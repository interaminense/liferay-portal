import ClayLinkProvider from 'shared/components/ClayLinkProvider';
import mockStore from 'test/mock-store';
import React from 'react';
import TouchpointProfile, {OVERVIEW_TAB_ID} from '../TouchpointProfile';
import {Provider} from 'react-redux';
import {cleanup, render, screen} from '@testing-library/react';
import {WorkspacePage} from 'test/mock-page-context';

jest.mock('shared/components/download-report/DownloadCSVReport', () => ({
	__esModule: true,
	default: () => null,
}));

jest.mock('shared/components/download-report/DownloadPDFReport', () => ({
	__esModule: true,
	default: () => null,
}));

jest.mock('shared/components/AccountDropdown', () => ({
	__esModule: true,
	default: () => null,
}));

jest.mock('shared/components/SegmentDropdown', () => ({
	__esModule: true,
	default: () => null,
}));

jest.mock('../../components/ExperienceDropdown', () => ({
	__esModule: true,
	default: () => null,
}));

jest.mock('shared/components/dropdown-range-key/DropdownRangeKey', () => ({
	DropdownRangeKey: () => null,
}));

jest.mock('shared/context/channel', () => ({
	useChannelContext: () => ({selectedChannel: {name: 'test channel'}}),
}));

jest.mock('shared/context/dataSources', () => ({
	useDataSources: () => ({empty: false}),
}));

jest.mock('shared/hooks/useQueryRangeSelectors', () => ({
	useQueryRangeSelectors: () => ({rangeKey: '30'}),
}));

const renderTouchpointProfile = (touchpoint: string) =>
	render(
		<WorkspacePage>
			<Provider store={mockStore()}>
				<ClayLinkProvider>
					<TouchpointProfile
						className=""
						renderContent={() => null}
						router={{
							params: {
								channelId: '1',
								groupId: '2',
								title: 'Home',
								touchpoint,
							},
							query: {},
						}}
						tabId={OVERVIEW_TAB_ID}
					/>
				</ClayLinkProvider>
			</Provider>
		</WorkspacePage>
	);

describe('TouchpointProfile', () => {
	it('links the touchpoint only when it is an http url', () => {
		renderTouchpointProfile('https://www.liferay.com/home');

		expect(
			screen.getByText('https://www.liferay.com/home').closest('a')
		).toHaveAttribute('href', 'https://www.liferay.com/home');

		cleanup();

		renderTouchpointProfile('javascript%3Aalert(1)');

		const anchor = screen.getByText('javascript:alert(1)').closest('a');

		expect(anchor).not.toHaveAttribute('href');
		expect(anchor).not.toHaveAttribute('target');
	});
});
