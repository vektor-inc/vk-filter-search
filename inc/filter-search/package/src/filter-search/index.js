import { ReactComponent as Icon } from './icon.svg';
import metadata from './block.json';
import edit, { TEMPLATE } from './edit';
import save from './save';
import deprecated from './deprecated/';
import { getBlockTypeTemplateSettings } from '@vk-filter-search/common/inner-blocks-template';

const { name } = metadata;

export { metadata, name };

export const settings = {
	icon: <Icon />,
	example: {
		attributes: {
			TargetPostType: 'post',
			DisplayOnResult: false,
			FormID: null,
		},
		innerBlocks: [
			{
				name: 'vk-filter-search/taxonomy-search',
				attributes: {
					isSelectedTaxonomy: 'category',
				},
			},
			{
				name: 'vk-filter-search/taxonomy-search',
				attributes: {
					isSelectedTaxonomy: 'post_tag',
				},
			},
			{
				name: 'vk-filter-search/keyword-search',
			},
		],
	},
	edit,
	save,
	deprecated,
	// Read through window so that the script does not stop on screens where PHP does not pass the value.
	// PHP から値が渡されない画面でも JS が止まらないよう、window 経由で読む。
	...getBlockTypeTemplateSettings( TEMPLATE, window.vk_filter_search_params ),
};
