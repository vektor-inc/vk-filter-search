import { ReactComponent as Icon } from './icon.svg';
import { __ } from '@wordpress/i18n';

import metadata from './block.json';
import edit from './edit';

const { name } = metadata;

export { metadata, name };

// This file is also loaded on screens where PHP does not pass VKSearchTitle, such as the VK Blocks settings page.
// Do not read VKSearchTitle at load time (e.g. in attribute defaults), or the script stops there (issue #599).
// このファイルは VK Blocks の設定画面など、PHP から VKSearchTitle が渡されない画面でも読み込まれる。
// 読み込み時（属性の既定値など）に VKSearchTitle を参照すると、そこで JS が止まるため参照しないこと（issue #599）。
export const settings = {
	icon: <Icon />,
	attributes: {
		...metadata.attributes,
		queriesFormat: {
			type: 'string',
			// translators: %s is replaced with search query
			default: __( 'Search Result for %s', 'vk-filter-search' ),
		},
		queryDateMinFormat: {
			type: 'string',
			// translators: %s is replaced with date
			default: __( 'From %s', 'vk-filter-search' ),
		},
		queryDateMaxFormat: {
			type: 'string',
			// translators: %s is replaced with date
			default: __( 'To %s', 'vk-filter-search' ),
		},
		queryDaterRangeFormat: {
			type: 'string',
			// translators: %1$s is replaced with date1, %2$s is replaced with date2
			default: __( 'From %1$s to %2$s', 'vk-filter-search' ),
		},
	},
	edit,
};
