import HttpLink from '../HttpLink';
import React from 'react';
import {cleanup, render} from '@testing-library/react';

const LABEL = 'Liferay';

describe('HttpLink', () => {
	afterEach(cleanup);

	it('renders an http url as a link', () => {
		const {getByText} = render(
			<HttpLink href="http://www.liferay.com" target="_blank">
				{LABEL}
			</HttpLink>
		);

		const link = getByText(LABEL).closest('a');

		expect(link).toHaveAttribute('href', 'http://www.liferay.com');
		expect(link).toHaveAttribute('target', '_blank');
	});

	it('renders an https url as a link', () => {
		const {getByText} = render(
			<HttpLink href="https://www.liferay.com">{LABEL}</HttpLink>
		);

		expect(getByText(LABEL).closest('a')).toHaveAttribute(
			'href',
			'https://www.liferay.com'
		);
	});

	it('renders a javascript url as plain text', () => {
		const {container, getByText} = render(
			<HttpLink href="javascript:alert(1)">{LABEL}</HttpLink>
		);

		expect(getByText(LABEL)).toBeInTheDocument();
		expect(container.querySelector('a')).toBeNull();
	});

	it('renders a data url as plain text', () => {
		const {container, getByText} = render(
			<HttpLink href="data:text/html,<script>alert(1)</script>">
				{LABEL}
			</HttpLink>
		);

		expect(getByText(LABEL)).toBeInTheDocument();
		expect(container.querySelector('a')).toBeNull();
	});

	it('renders the fallback instead of the children when the url is not http or https', () => {
		const {container, queryByText} = render(
			<HttpLink
				fallback={<span className="fallback">{'Fallback'}</span>}
				href="javascript:alert(1)"
			>
				{LABEL}
			</HttpLink>
		);

		expect(queryByText(LABEL)).toBeNull();
		expect(queryByText('Fallback')).toHaveClass('fallback');
		expect(container.querySelector('a')).toBeNull();
	});

	it('renders the children, not the fallback, when the url is http', () => {
		const {queryByText} = render(
			<HttpLink
				fallback={<span>{'Fallback'}</span>}
				href="https://www.liferay.com"
			>
				{LABEL}
			</HttpLink>
		);

		expect(queryByText('Fallback')).toBeNull();
		expect(queryByText(LABEL)?.closest('a')).toHaveAttribute(
			'href',
			'https://www.liferay.com'
		);
	});

	it('renders a missing url as plain text', () => {
		const {container, getByText} = render(<HttpLink>{LABEL}</HttpLink>);

		expect(getByText(LABEL)).toBeInTheDocument();
		expect(container.querySelector('a')).toBeNull();
	});
});
