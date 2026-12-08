import {
	AdvancedCheckboxControl,
	FormDisplaySettingNote,
	isFormDisplaySettingNoteShown,
	SearchResultPageSettingPanel,
	useAriaDescribedByRef,
} from '@vk-filter-search/common/component';
import { getInnerBlocksTemplate } from '@vk-filter-search/common/inner-blocks-template';

import { __ } from '@wordpress/i18n';
import {
	InnerBlocks,
	InspectorControls,
	useBlockProps,
} from '@wordpress/block-editor';
import {
	PanelBody,
	BaseControl,
	SelectControl,
	ToggleControl,
} from '@wordpress/components';
import { select } from '@wordpress/data';
import { useEffect } from '@wordpress/element';

// Child blocks placed first when the block is newly inserted (InnerBlocks for 7.1 or earlier, the settings in index.js for 7.2 or later)
// 新しく置いたときに最初に並べる子ブロック（7.1 以前は InnerBlocks、7.2 以降は index.js のブロックの設定へ渡す）
export const TEMPLATE = [
	[
		'vk-filter-search/taxonomy-search',
		{
			isSelectedTaxonomy: 'category',
		},
	],
	[
		'vk-filter-search/taxonomy-search',
		{
			isSelectedTaxonomy: 'post_tag',
		},
	],
	[ 'vk-filter-search/keyword-search' ],
];

export default function FilterSearchEdit( props ) {
	const { attributes, setAttributes, clientId } = props;

	const {
		TargetPostType,
		DisplayOnResult,
		DisplayOnPosttypeArchive,
		SearchResultPageID,
		FormID,
	} = attributes;

	const pathString = window.location.pathname;

	//eslint-disable-next-line camelcase,no-undef
	const isBlockTheme = vk_filter_search_params.isBlockTheme;

	let currentPostType = null;
	let currentPostID = null;
	if (
		pathString.indexOf( 'site-editor.php' ) === -1 &&
		pathString.indexOf( 'widgets.php' ) === -1
	) {
		currentPostType = select( 'core/editor' ).getCurrentPostType();
		currentPostID = select( 'core/editor' ).getCurrentPostId();
	}

	const isParentReusableBlock = !! select(
		'core/block-editor'
	).getBlockParentsByBlockName( clientId, [ 'core/block' ] ).length;

	useEffect( () => {
		if ( clientId ) {
			// 先祖のブロックに再利用ブロックがない場合
			if ( ! isParentReusableBlock.length ) {
				// 投稿タイプが Filter Search の場合は現在の投稿 ID をそうでなければブロックの ID を FormID に格納
				if ( currentPostType === 'filter-search' && !! currentPostID ) {
					setAttributes( { FormID: currentPostID } );
				} else {
					setAttributes( { FormID: clientId } );
				}
				// 一応投稿 ID を PostID に格納しておく
				setAttributes( {
					PostID: !! currentPostID ? currentPostID : null,
				} );
			}
		}
	}, [ clientId ] );

	useEffect( () => {
		const iframe = document.querySelector(
			'.block-editor__container iframe'
		);
		const iframeDoc = iframe?.contentWindow?.document;
		const targetDoc = iframeDoc || document;

		// eslint-disable-next-line no-undef
		const observer = new MutationObserver( () => {
			const editorRoot = targetDoc.querySelector(
				'.block-editor-block-list__layout'
			);
			if ( ! editorRoot ) {
				return;
			}

			const filterSearchSubmit = editorRoot.querySelectorAll(
				'.vk-filter-search .vkfs_submit'
			);
			if ( filterSearchSubmit.length === 0 ) {
				return;
			}

			filterSearchSubmit.forEach( ( link ) => {
				if ( link.dataset.prevented ) {
					return;
				} // 二重適用防止

				link.dataset.prevented = 'true';
				link.addEventListener( 'click', function ( event ) {
					event.preventDefault();
					link.style.cursor = 'default';
					link.style.boxShadow = 'unset';
					link.style.pointerEvents = 'none';
				} );
				link.addEventListener( 'mouseover', function ( event ) {
					event.preventDefault();
					link.style.cursor = 'default';
					link.style.boxShadow = 'unset';
					link.style.pointerEvents = 'none';
				} );
			} );
		} );
		const observeTarget =
			targetDoc.querySelector( '.block-editor-block-list__layout' ) ||
			targetDoc.body;
		if ( observeTarget ) {
			observer.observe( observeTarget, {
				childList: true,
				subtree: true,
			} );
		}

		// クリーンアップ
		return () => {
			observer.disconnect();
		};
	}, [] );

	let postTypeAlert = '';
	if (
		( currentPostType && currentPostType !== 'filter-search' ) ||
		! currentPostType
	) {
		postTypeAlert = (
			<ul className={ `vkfs__alert vkfs__alert--warning` }>
				<li>
					{ __(
						'Please do not place the VK Filter Search Block directly into the normal post content or the site editor. First, create a form using the Post Type "VK Filter Search".',
						'vk-filter-search'
					) }
				</li>
				<li>
					{ __(
						'After that, please place the "Call Filter Search" Block where you want the form displayed and select the form you created.',
						'vk-filter-search'
					) }
				</li>
			</ul>
		);
	}

	let blockThemeAlert = '';
	if ( isBlockTheme && DisplayOnResult ) {
		blockThemeAlert = (
			<p
				className={ `vkfs__alert vkfs__alert--danger vkfs__alert--blockTheme` }
			>
				{ __(
					'If you want to display the Search Form on the results screen, you need to put a "Search Result Form" block in the "Search" template on theme editor.',
					'vk-filter-search'
				) }
			</p>
		);
	}

	let blockThemeAlertArchive = '';

	if ( isBlockTheme && '[]' !== DisplayOnPosttypeArchive ) {
		blockThemeAlertArchive = (
			<p
				className={ `vkfs__alert vkfs__alert--danger vkfs__alert--blockTheme` }
			>
				{ __(
					'If you want to display the Search Form on the Post Type Archive screen, you need to put a "Search Result Form" block in the "Archive" template on theme editor.',
					'vk-filter-search'
				) }
				{ __(
					'Alternatively, uncheck it and place the search form directly in the archive page template.',
					'vk-filter-search'
				) }
			</p>
		);
	}

	// 旧版のフォームの表示の設定の説明。2つの設定から読み上げで参照させる
	const formDisplayNoteId = `vkfs-form-display-setting-note-${ clientId }`;
	const formDisplayNoteDescribedBy = isFormDisplaySettingNoteShown(
		currentPostType
	)
		? formDisplayNoteId
		: undefined;
	const displayOnResultToggleRef = useAriaDescribedByRef(
		formDisplayNoteDescribedBy
	);

	let formOptionControl = '';
	if (
		pathString.indexOf( 'site-editor.php' ) === -1 &&
		pathString.indexOf( 'widgets.php' ) === -1
	) {
		formOptionControl = (
			<>
				<BaseControl id={ 'vkfs-search-form-DisplayOnResult' }>
					<ToggleControl
						label={ __(
							'Display this form on search result page',
							'vk-filter-search'
						) }
						checked={ DisplayOnResult }
						ref={ displayOnResultToggleRef }
						onChange={ ( checked ) =>
							setAttributes( {
								DisplayOnResult: checked,
							} )
						}
					/>
					{ blockThemeAlert }
				</BaseControl>
				<BaseControl
					id={ 'vkfs-search-form-DisplayOnPosttypeArchive' }
					label={ __(
						'Display on post type archive.',
						'vk-filter-search'
					) }
				>
					<AdvancedCheckboxControl
						schema={ 'DisplayOnPosttypeArchive' }
						rawData={
							//eslint-disable-next-line camelcase,no-undef
							vk_filter_search_params.post_type_archive_checkbox
						}
						checkedData={ JSON.parse( DisplayOnPosttypeArchive ) }
						ariaDescribedBy={ formDisplayNoteDescribedBy }
						{ ...props }
					/>
					{ blockThemeAlertArchive }
				</BaseControl>
				<FormDisplaySettingNote
					currentPostType={ currentPostType }
					id={ formDisplayNoteId }
				/>
			</>
		);
	}

	let hiddenPostTypes;

	if ( TargetPostType === '' ) {
		hiddenPostTypes = '';
	} else {
		hiddenPostTypes = (
			<input type="hidden" name="post_type" value={ TargetPostType } />
		);
	}

	let hiddenResult;
	if ( DisplayOnResult ) {
		hiddenResult = (
			<input type="hidden" name="vkfs_form_id" value={ FormID } />
		);
	} else {
		hiddenResult = '';
	}

	const blockProps = useBlockProps( {
		className: `vk-filter-search vkfs`,
	} );

	return (
		<>
			<InspectorControls>
				{ currentPostType === 'filter-search' && (
					<SearchResultPageSettingPanel
						currentPostType={ currentPostType }
						SearchResultPageID={ SearchResultPageID }
						setAttributes={ setAttributes }
						//eslint-disable-next-line camelcase,no-undef
						pageList={ vk_filter_search_params.page_list }
					/>
				) }
				<PanelBody
					title={ __( 'Search Form Setting', 'vk-filter-search' ) }
					initialOpen={ true }
				>
					{ postTypeAlert }
					<BaseControl id={ 'vkfs-search-TargetPostType' }>
						<SelectControl
							label={ __(
								'Target of Post Type',
								'vk-filter-search'
							) }
							value={ TargetPostType }
							//eslint-disable-next-line camelcase,no-undef
							options={ vk_filter_search_params.post_type_select }
							onChange={ ( value ) =>
								setAttributes( { TargetPostType: value } )
							}
						/>
					</BaseControl>
					{ formOptionControl }
				</PanelBody>
				<PanelBody
					title={ __( 'VK Filter Search', 'vk-filter-search' ) }
					initialOpen={ true }
					className={ 'vkfs__pro' }
				>
					<BaseControl id={ 'vkfs-search-form-03' }>
						<p>
							<strong>
								{ __(
									'Get more features',
									'vk-filter-search'
								) }
							</strong>
						</p>
						<ul>
							<li>
								{ __( 'Post date search', 'vk-filter-search' ) }
							</li>
							<li>
								{ __(
									'Search Result Single Order',
									'vk-filter-search'
								) }
							</li>
							<li>
								{ __(
									'Custom Field Search (beta)',
									'vk-filter-search'
								) }
							</li>
							<li>
								{ __(
									'Editable text for search buttons, labels and placeholder',
									'vk-filter-search'
								) }
							</li>
						</ul>
						<p>{ __( 'and more…', 'vk-filter-search' ) }</p>
						<a
							className={ 'button button-primary' }
							target={ '_blank' }
							href={ __(
								'https://vk-filter-search.com/',
								'vk-filter-search'
							) }
							rel="noreferrer"
						>
							<span>
								{ __(
									'Check the Pro Features',
									'vk-filter-search'
								) }
							</span>
						</a>
					</BaseControl>
				</PanelBody>
			</InspectorControls>
			<form
				{ ...blockProps }
				method={ `get` }
				//eslint-disable-next-line camelcase,no-undef
				action={ vk_filter_search_params.home_url }
			>
				<div className={ `vkfs__labels` }>
					<InnerBlocks
						// allowedBlocks は子ブロックの block.json から parent で指定されている
						templateLock={ false }
						template={ getInnerBlocksTemplate(
							TEMPLATE,
							window.vk_filter_search_params
						) }
					/>
				</div>
				{ hiddenPostTypes }
				{ hiddenResult }
				<input type="hidden" name="vkfs_submitted" value="true" />
				<button
					className={ `vkfs_submit btn btn-primary` }
					type={ `submit` }
				>
					{ __( 'Search', 'vk-filter-search' ) }
				</button>
			</form>
		</>
	);
}
