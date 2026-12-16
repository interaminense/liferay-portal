import ClayLink from '@clayui/link';
import React from 'react';
import {isHttpURL} from 'shared/util/url';

interface IHttpLinkProps extends React.ComponentProps<typeof ClayLink> {

	/**
	 * What to render when the href is not an absolute http or https url.
	 * Defaults to the children, without the link.
	 */
	fallback?: React.ReactNode;
}

const HttpLink: React.FC<IHttpLinkProps> = ({
	children,
	fallback,
	href,
	...otherProps
}) => {
	if (!isHttpURL(href)) {
		return <>{fallback ?? children}</>;
	}

	return (
		<ClayLink href={href} {...otherProps}>
			{children}
		</ClayLink>
	);
};

export default HttpLink;
