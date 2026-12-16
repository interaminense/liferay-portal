import ClayLink from '@clayui/link';
import ClayLinkProvider from '../ClayLinkProvider';
import React from 'react';
import {cleanup, render} from '@testing-library/react';

describe('ClayLinkProvider', () => {
	it('keeps only the hrefs that resolve to http or https', () => {
		const ref = React.createRef<HTMLAnchorElement>();

		const {getByText} = render(
			<ClayLinkProvider>
				<ClayLink
					href="https://www.liferay.com"
					ref={ref}
					target="_blank"
				>
					{'absolute'}
				</ClayLink>

				<ClayLink href="/workspace/1/sites">{'relative'}</ClayLink>

				<ClayLink
					className="btn btn-primary"
					href="javascript:alert(1)"
					target="_blank"
				>
					{'rejected'}
				</ClayLink>
			</ClayLinkProvider>
		);

		const absolute = getByText('absolute').closest('a');

		expect(absolute).toHaveAttribute('href', 'https://www.liferay.com');
		expect(absolute).toHaveAttribute('rel', 'noreferrer noopener');
		expect(absolute).toHaveAttribute('target', '_blank');
		expect(ref.current).toBe(absolute);

		expect(getByText('relative').closest('a')).toHaveAttribute(
			'href',
			'/workspace/1/sites'
		);

		const rejected = getByText('rejected').closest('a');

		expect(rejected).not.toHaveAttribute('href');
		expect(rejected).not.toHaveAttribute('rel');
		expect(rejected).not.toHaveAttribute('target');
		expect(rejected).toHaveClass('btn', 'btn-primary');

		cleanup();

		[
			'JaVaScRiPt:alert(1)',
			' \tjavascript:alert(1)',
			'data:text/html,<script>alert(1)</script>',
			'vbscript:msgbox(1)',
		].forEach((href) => {
			const {container} = render(
				<ClayLinkProvider>
					<ClayLink href={href}>{'link'}</ClayLink>
				</ClayLinkProvider>
			);

			expect(container.querySelector('a')).not.toHaveAttribute('href');

			cleanup();
		});
	});
});
