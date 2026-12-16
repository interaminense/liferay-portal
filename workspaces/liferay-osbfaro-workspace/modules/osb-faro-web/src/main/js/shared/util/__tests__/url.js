import {
	isHttpURL,
	removeUriQueryParam,
	setUriFilterValues,
	setUriQueryValue,
	setUriQueryValues,
} from '../url';
import {Map, Set} from 'immutable';

describe('setUriFilterValues', () => {
	it('should add filter queries to url and return as a string', () => {
		const mockFilterBy = new Map({
			biz: new Set(['buz']),
			foo: new Set(['bar', 'baz']),
		});

		const url = 'http://www.liferay.com';

		expect(setUriFilterValues(mockFilterBy, url)).toBe(
			'/?biz=buz&foo=bar%2Cbaz'
		);
	});
});

describe('setUriFilterValues', () => {
	it('should set the uri filter params from the filterBy Map', () => {
		const url = 'http://www.liferay.com';

		const mockFilterBy = new Map({
			devices: new Set(['desktop', 'mobile']),
			foo: new Set(['bar']),
		});

		expect(setUriFilterValues(mockFilterBy, url)).toBe(
			'/?devices=desktop%2Cmobile&foo=bar'
		);
	});
});

describe('setUriQueryValue', () => {
	it('should add query to url and return as a string', () => {
		const url = 'http://www.liferay.com';

		expect(setUriQueryValue(url, 'foo', 'bar')).toBe('/?foo=bar');

		expect(setUriQueryValue(url, 'foo')).toBe('/');
	});
});

describe('setUriQueryValues', () => {
	it('should add multiple queries to url and return as a string', () => {
		const url = 'http://www.liferay.com';

		expect(setUriQueryValues({baz: 'qux', foo: 'bar'}, url)).toBe(
			'/?baz=qux&foo=bar'
		);
	});
});

describe('removeUriQueryParam', () => {
	it('should remove uri query param', () => {
		const href =
			'http://localhost:3000/project/33551/touchpoints/?sortField=views';
		const name = 'sortField';
		const removeURI = removeUriQueryParam(href, name);

		expect(removeURI).toEqual('/project/33551/touchpoints/');
	});
});

describe('isHttpURL', () => {
	it('accepts an absolute http url', () => {
		expect(isHttpURL('http://www.liferay.com/home')).toBe(true);
	});

	it('accepts an absolute https url', () => {
		expect(isHttpURL('https://www.liferay.com/home?a=b#c')).toBe(true);
	});

	it('accepts the scheme in any letter case', () => {
		expect(isHttpURL('HTTPS://www.liferay.com')).toBe(true);
	});

	it('rejects a javascript url', () => {
		expect(isHttpURL('javascript:alert(1)')).toBe(false);
	});

	it('rejects a javascript url in mixed case', () => {
		expect(isHttpURL('JaVaScRiPt:alert(1)')).toBe(false);
	});

	it('rejects a javascript url with a tab or a newline in the scheme', () => {
		expect(isHttpURL('java\tscript:alert(1)')).toBe(false);
		expect(isHttpURL('java\nscript:alert(1)')).toBe(false);
	});

	it('rejects a javascript url with leading whitespace', () => {
		expect(isHttpURL(' \tjavascript:alert(1)')).toBe(false);
	});

	it('rejects a percent encoded javascript url', () => {
		expect(isHttpURL('javascript%3Aalert(1)')).toBe(false);
		expect(isHttpURL('javascript%253Aalert(1)')).toBe(false);
	});

	it('rejects a data url', () => {
		expect(isHttpURL('data:text/html,<script>alert(1)</script>')).toBe(
			false
		);
	});

	it('rejects a vbscript url', () => {
		expect(isHttpURL('vbscript:msgbox(1)')).toBe(false);
	});

	it('rejects a url without a scheme', () => {
		expect(isHttpURL('www.liferay.com')).toBe(false);
		expect(isHttpURL('/relative/path')).toBe(false);
		expect(isHttpURL('//liferay.com')).toBe(false);
	});

	it('rejects a value that is not a string', () => {
		expect(isHttpURL(undefined)).toBe(false);
		expect(isHttpURL(null)).toBe(false);
		expect(isHttpURL(42)).toBe(false);
		expect(isHttpURL('')).toBe(false);
	});
});
