/**
 * Switches where the InnerBlocks template (the child blocks placed first) is passed,
 * depending on the WordPress version.
 * InnerBlocks（子ブロックを置く領域）の template（最初に並べる子ブロックの一覧）の渡し先を、
 * WordPress のバージョンで出し分ける。
 *
 * - 7.2 or later: put the template in the registerBlockType() settings and do not pass it to InnerBlocks.
 *   The template prop of InnerBlocks is deprecated in 7.2 and passing it shows a warning in the console.
 *   7.2 以降: registerBlockType() の設定に template を入れ、InnerBlocks には渡さない。
 *   InnerBlocks の template プロップは 7.2 で非推奨になり、渡すとコンソールに警告が出るため。
 * - 7.1 or earlier: pass the template to the template prop of InnerBlocks only.
 *   The editor of 7.1 or earlier does not read the template in the settings.
 *   7.1 以前: InnerBlocks の template プロップにだけ渡す。
 *   7.1 以前のエディタは設定の template を読まないため、設定だけでは子ブロックが並ばない。
 *
 * Each block passes the same template and the same params to these two places.
 * ブロック側では、同じ template と同じ params を次の 2 か所に渡す。
 * - index.js settings: `...getBlockTypeTemplateSettings( TEMPLATE, window.vk_filter_search_params )`
 * - edit.js InnerBlocks: `template={ getInnerBlocksTemplate( TEMPLATE, window.vk_filter_search_params ) }`
 *
 * Pass the object that wp_localize_script() sets for the script of the block itself
 * (vk_filter_search_params for the free blocks, vk_filter_search_pro_params for the Pro blocks).
 * The settings are built when the script is loaded, and the object of another script
 * may not be defined yet at that time.
 * params には、そのブロック自身のスクリプトに wp_localize_script() で渡した値
 * （無料版は vk_filter_search_params、Pro 版は vk_filter_search_pro_params）を渡すこと。
 * 設定はスクリプトの読み込み時に作られ、その時点では別のスクリプトの値がまだ無いことがある。
 */

/**
 * Whether the editor reads the template in the block type settings (WordPress 7.2 or later).
 * 設定の template をエディタが読むバージョン（WordPress 7.2 以降）かを判定する。
 *
 * Reads blockTypeTemplateSupported, the result of VK_Filter_Search_Block::is_block_type_template_supported() in PHP.
 * wp_localize_script() turns booleans into strings (true is "1", false is ""), so "1" is treated as true.
 * Returns false when the value is missing. With false, the child blocks are still placed in 7.2
 * (only the warning is shown), so it is the safe side when the version cannot be determined.
 * PHP の VK_Filter_Search_Block::is_block_type_template_supported() の結果（blockTypeTemplateSupported）を読む。
 * wp_localize_script() は真偽値を文字列にする（true は "1"、false は ""）ため、"1" を true として扱う。
 * 値が無いときは false にする。false 側は 7.2 でも子ブロックが並ぶ（警告が出るだけ）ため、
 * 判定できないときの安全側になる。
 *
 * @param {Object|undefined} params Values passed with wp_localize_script(). wp_localize_script() で渡した値。
 * @return {boolean} True for 7.2 or later. 7.2 以降なら true。
 */
export function isBlockTypeTemplateSupported( params ) {
	const value = params?.blockTypeTemplateSupported;
	return value === true || value === '1';
}

/**
 * Returns the template to spread into the registerBlockType() settings.
 * registerBlockType() の設定へ展開して加える template を返す。
 *
 * @param {Array}            template Child blocks placed first. 最初に並べる子ブロックの一覧。
 * @param {Object|undefined} params   Values passed with wp_localize_script(). wp_localize_script() で渡した値。
 * @return {Object} { template } for 7.2 or later, an empty object for 7.1 or earlier. 7.2 以降なら { template }、7.1 以前なら空のオブジェクト。
 */
export function getBlockTypeTemplateSettings( template, params ) {
	return isBlockTypeTemplateSupported( params ) ? { template } : {};
}

/**
 * Returns the value for the template prop of InnerBlocks. Returns undefined for 7.2 or later so that it is not passed.
 * InnerBlocks の template プロップに渡す値を返す。7.2 以降は undefined を返して渡さない。
 *
 * @param {Array}            template Child blocks placed first. 最初に並べる子ブロックの一覧。
 * @param {Object|undefined} params   Values passed with wp_localize_script(). wp_localize_script() で渡した値。
 * @return {Array|undefined} The template for 7.1 or earlier, undefined for 7.2 or later. 7.1 以前なら template、7.2 以降なら undefined。
 */
export function getInnerBlocksTemplate( template, params ) {
	return isBlockTypeTemplateSupported( params ) ? undefined : template;
}
