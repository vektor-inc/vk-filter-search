=== VK Filter Search ===
Contributors: vektor-inc,kurudrive,rickaddison7634,naoki0h,mimitips,una9,sysbird,chiakikouno,mtdkei,next-season,beetrio189
Donate link:
Tags: Guternberg, Search
Requires at least: 6.6
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 2.22.4
License: GPLv2 or later
License URI: http://www.gnu.org/licenses/gpl-2.0.html

This plugin allows you to add a search function as a block to narrow down your search by category, tag, custom post type, keyword, etc.

== Description ==
This is the Filter & Search plugin for WordPress compatible with Gutenberg Block Editor.
This plugin makes it easy to put search box anywhere on your WordPress website.
If you have custom post type, you can also narrow down the search by custom post types.

= Add Filter Function =
Site visitors can search your posts by filtered category, tag, custom post type, keyword, etc.
You can see the documentation [on our website](https://vk-filter-search.com/).

= 5,000+ Active installations =
Since its release in November 2020, it has been installed on many websites.

= Block Editor Support =
You can easily place the search box as a block. No coding in PHP etc is required.

= Easy to Use =
With this plugin, you can create the Filter Search Block on your edit screen.
If you have custom post types, you can also narrow down the search by custom post types.

## Features
* Block editor support
* Taxonomy search (category, tag, custom taxonomy)
* Keyword search
* Specify the target post type (post, page, custom post type)
* Insert form in search result page
* Display on post archive page

= Pro Version =
Pro Version has a Wide Range of Features!
* Post Date Search Block
* Search Result Single Order
* Custom Field Search (beta)
* Check Boxes or Radio Buttons are also available for selection
* AND/OR search settings for checkbox selection
* When using Taxonomy Search Block, the “Post Counts” can be displayed
* When using Taxonomy Search Block, terms with no postings can be displayed
* Block width settings for each screen size
* Editable text for labels (item names)
* Editable text for search buttons
Find out about additional features of VK Filter Search Pro [on our website](https://vk-filter-search.com/).

== Installation ==

This plugin can be installed directly from “Plugins” in your WordPress dashboard.

1. Upload the entire "vk-filter-search" folder to the /wp-content/plugins/ directory, or install the plugin through your WordPress ‘Plugins’ screen directly. Then activate the plugin through the ‘Plugins’ menu on your WordPress dashboard.
2. Type '/filter' on the edit screen and the VK Filter Search Block will appear in the suggested list.
3. If you select “VK Filter Search” from the suggested list, some preset blocks are inserted to edit the area. Taxonomy Search Block (Set to Category) / Taxonomy Search Block (Set to Tag) / Keyword Search Block / Search Button Block are inserted as preset blocks.
4. You can change the setting of the block. (e.g. the taxonomy to target, the order of the blocks)

== Frequently Asked Questions ==

= Is it compatible with various themes? =
Basically, it's supposed to work fine with any themes. However, there may be some visual design issues mainly related to CSS. It may cause display problems.

= Does the layout of the search results page change on the different themes? =
Yes, the layout of the search results depends on the theme. The search results page and the ability to control the layout of the search results page provided by each theme make such a difference.

= How many labels (item names) can I set? =
Items are placed in blocks, so there are no limitations on the numbers. However, you can set only one label per search item (e.g. category).

= Can it search the post content? =
Yes, users can search the content field of the posts with the Keyword Search Block.

= Is it possible to use checkboxes or radio buttons? =
Users can use checkboxes and radio buttons with the Pro version.
Please check out the feature [comparison between the free and pro versions](https://vk-filter-search.com/docs/free-vs-pro-features-comparison/).

= Which languages are available? =
It is currently available in English and Japanese.
More languages will be added in the future. If you would like to help with translation, please click on the link below to join the contribution.
[Translating WordPress](https://translate.wordpress.org/projects/wp-plugins/vk-filter-search/)

== Screenshots ==

1. Editor View
2. List View
3. Display this form on your search result page
4. Search Results page

== Changelog ==

= 2.22.4 =
[ Security Fix ] Harden search result title output.

= 2.22.3 =
[ Bug Fix ][ Search Result Title ] Fixed an issue where a JavaScript error appeared in the browser console when opening Settings > VK Blocks.
[ Bug Fix ][ VK Filter Search / VK Filter Search Pro ] Fixed an issue where a deprecation warning appeared in the browser console when using the search form block in the block editor on WordPress 7.2.
[ Other ] Updated "Tested up to" to WordPress 7.2.

= 2.22.0 =
[ New Feature ][ VK Filter Search Pro ] Each condition in the list at the top of the form can now be cleared on the spot, and "Clear all" next to the heading clears every condition at once.
[ New Feature ][ VK Filter Search Pro ] Added a list of the currently selected conditions at the top of forms placed with the Pro block. Shortcode and free block forms are not covered. Forms saved before this update keep the list off, and the block setting "Selected conditions" turns it on or off.
[ Spec Change ][ VK Filter Search Pro / Taxonomy Search Pro ] Unified the size of the accordion toggle button, which differed by 2px depending on the theme. On themes without a CSS reset the button is now 2px smaller, and rows that have a sub-level become 2px shorter.
[ Spec Change ][ Search Result Single Order ] In the custom field selector of the Search Result Single Order block, fields starting with "_" are now hidden by default and can be shown with the "Show internal fields (starting with "_")" option.
[ Spec Change ][ Taxonomy Search / Taxonomy Search Pro ] When the same taxonomy appears in more than one form on a page, the second and later choice lists now get a numbered ID such as "vkfs_category-2" to avoid duplicate IDs. CSS that targets an ID such as #vkfs_category now applies only to the first form; use the class on every form instead, such as .vkfs__input-wrap--category_name (.vkfs__input-wrap--tag for tags, .vkfs__input-wrap--{taxonomy slug} for custom taxonomies, with "_not" added for exclusion checkboxes).
[ Bug Fix ][ VK Filter Search Pro ] Fixed an issue where the label accordion could not be opened or closed with the keyboard and did not tell assistive technology whether an item was open or closed.
[ Bug Fix ][ Taxonomy Search Pro ] Fixed an issue where the hierarchical accordion could not be opened or closed with the keyboard, lost the focus every time it was toggled, and kept the checkboxes of a closed level in the tab order.
[ Bug Fix ][ Taxonomy Search Pro ] Fixed an issue where a level folded by the accordion or collapse display gave no sign that it contained selected terms, so search conditions stayed hidden from the user. The number of terms selected below the level is now shown next to it.
[ Bug Fix ][ Taxonomy Search Pro ] Fixed an issue where a long term name pushed the accordion toggle button onto the next line, leaving an arrow on a line of its own so it was unclear which term it belonged to. Long term names now wrap inside their own row.
[ Security Fix ][ VK Filter Search / VK Filter Search Pro ] Added escaping to the form ID output of the search form block.
[ Security Fix ][ Search Result Form ] Fixed the search result form so that it does not display posts other than those of the VK Filter Search post type.
[ Security Fix ][ VK Filter Search Pro ] Fixed the narrowing by the post type specified in the URL so that it is limited to publicly available post types.
[ Security Fix ][ Search Result Single Order ] Limited the custom fields accepted for sorting the search results. Fields starting with "_" can be used only in forms saved by an Editor or Administrator, or when allowed with the vkfs_orderby_allowed_protected_meta_keys filter.
[ Security Fix ][ Search Result Form ] Password-protected forms, and forms placed in a password-protected post, are no longer shown on the search result page or post type archives; remove the password to show them. Visitors who cannot view the selected search result page now go to the default search result page; publish the page to use it.
[ Security Fix ][ VK Filter Search Pro ] The column min width is now applied only when it is a number with px, %, em, rem, vw or vh, in the editor preview as well (the Search Result Single Order block keeps its saved value). If you entered a value such as calc() in the code editor, set it again in the Column min width field.
[ Security Fix ][ Search Result Title ] The title formats now replace only %s, numbered placeholders such as %1$s, and %%. Other codes such as %d are now shown as they are (use %s instead), and a format with a single % no longer breaks the page.
[ Security Fix ][ Taxonomy Search / Taxonomy Search Pro ] HTML tags in term names and in the "Option Label for Non-Selected" text are now shown as text. HTML added through the list_cats filter is still output as before.
[ Security Fix ][ VK Filter Search / VK Filter Search Pro ] Only letters (a-z, A-Z), numbers, hyphens and underscores are now kept in the "Additional CSS class(es)" of the search blocks and in the class_name of the shortcodes; other characters such as Japanese, ":" and "/" (e.g. md:w-1/2) are removed. If your class names use them, rename the classes with these characters only.
[ Security Fix ][ VK Filter Search / VK Filter Search Pro ] Added sanitization to the output of the saved form HTML on the search result page and the post type archive page.
[ Security Fix ][ Taxonomy Search Pro ] The child term dropdown now loads child terms only from publicly viewable taxonomies. Child terms of non-public taxonomies, including those registered with publicly_queryable set to false, are no longer shown.
[ Security Fix ][ Taxonomy Search Pro ] The child term dropdown now uses the post count settings only when the server verifies them, counts only published posts, and caches its choices to reduce the load. Pages left in a page cache show child terms without counts until the cache is cleared. The saved search form on the search result page also shows child terms without counts until the original page is displayed again.
[ Security Fix ][ Post Date Search Pro ] The "Post Type of Disable Future Post" setting in the block sidebar is now a site setting that only administrators can change, and changes are saved immediately. Other users see it as read-only, and the current setting is carried over.
[ Security Fix ][ Custom Field Search Pro ] Only the fields of Custom Field Search blocks in saved content can now be used for narrowing, so fields of removed blocks no longer work. Fields starting with "_" work only in content saved by an Editor or Administrator, or in existing content created by one. Forms in theme template files work once the template is saved or the fields are allowed with the vkfs_custom_field_keys filter.
[ Security Fix ][ VK Filter Search / VK Filter Search Pro ] The settings to show a search form placed directly in a post or page on the search result page and post type archives now take effect only when the post is saved by an Editor or Administrator. Forms made with the "VK Filter Search" post type are not affected; forms placed by users below the Editor role are not shown there until an Editor or Administrator saves the post again.
[ Security Fix ][ VK Filter Search / VK Filter Search Pro ] The Call Filter Search Form block now shows nothing unless the selected post is a published or private search form without a password.

= 2.21.0 =
[ New Feature ][ VK Filter Search Pro ] Added an accordion option "Open items with search conditions" that keeps the items the user searched with open on the search result page.
[ Bug Fix ][ VK Filter Search Pro ] Fixed an issue where a taxonomy term with the slug "any" or "and" was incorrectly pre-selected as "no filter" in radio button search forms.
[ Bug Fix ][ Taxonomy Search Pro ] Fixed an issue where the hierarchical accordion kept checked child terms hidden on the search result page.
[ Bug Fix ][ Taxonomy Search Pro ] Fixed an issue where opening a term in the collapse accordion also closed the accordions nested inside it, not only the sibling terms on the same level.
[ Bug Fix ][ VK Filter Search Pro ] Fixed an issue where the label accordion animated its label rows and panels on every page load while the initial open / closed state was being applied.
[ Bug Fix ][ VK Filter Search Pro ] Fixed an issue where clicking the AND / OR search method inside a label opened or closed the accordion.

= 2.20.7 =
[ Spec Change ][ VK Filter Search / Pro ] Changed the SCSS breakpoints to max-value variables (576 / 768 / 992 / 1200 / 1400px) and rewrote the media queries with the range syntax instead of min-width / max-width.
[ Bug Fix ][ VK Filter Search Pro ] Fixed an issue where a PHP warning could be logged to the error log on PHP 8.0 and later in certain environments.

= 2.20.6 =
[ Other ] Added new contributors to the plugin credits.

= 2.20.5 =
[ Bug Fix ][ Taxonomy Search Pro ] Fixed PHP 8 warnings when child category AJAX request omits POST parameters.
[ Bug Fix ][ Custom Field Search Pro ] Fixed issue where 0 values did not narrow search results.
[ Bug Fix ][ Search Result Title ] Fixed a TypeError in PHP 8+ caused by passing an array to strpos() when get_query_var('s') returns an array during keyword search.
[ Design Bug Fix ][ VK Filter Search Pro ] Added a focus outline so the focused checkbox / radio button is visible during keyboard navigation.
[ Security Fix ][ Search Result Count ] Fixed Stored XSS via the before/after text and number style block attributes by sanitizing the render output.
[ Security Fix ][ Search Result Title ] Fixed Stored XSS via the HTML element (outerTagName) block attribute by restricting it to an allowed tag list.

= 2.20.4 =
[ Security Fix ][ Call Filter Search ] Applied esc_attr() to the value attribute of the hidden vkfs_form_id input as defense-in-depth.
[ Security Fix ][ Call Filter Search ] Fixed Stored XSS via className block attribute by applying esc_attr() to the class output.

= 2.20.3 =
[ Other ][ VK Filter Search / Pro ] Enable editing of filter search blocks when inserted from an unsynced pattern (WordPress 7.0 contentOnly support).

= 2.20.2 =
[ Bug Fix ][ Search Result Title ] Fixed search result title being empty when only taxonomy exclude terms are specified.

= 2.20.1 =
[ Bug Fix ] Fixed a TypeError in PHP 8+ caused by passing an array to strpos() when get_query_var() returns an array for taxonomy query variables.

= 2.20.0 =
[ Add Function ][ Taxonomy Search Pro ] Added Exclude Terms Setting to hide specific terms from filter choices (dropdown / checkbox / radio button).
[ Other ] Fix editor CSS loading method.

= 2.19.0 =
[ Add Function ][ Taxonomy Search Pro ] Support exclude taxonomy queries ( category / tag / taxonomy )
[ Specific Change ][ Taxonomy Search Pro ] Reversed screen size order for checkbox/radio button columns.

= 2.18.3 =
[ Add Function ][ Search Result Title / Search Result Count ] Correspond to the specified static page in the search results.

= 2.18.2 =
[ Other ] Update the Search Results Page Setting Guide.

= 2.18.1 =
[ Other ] Update the Search Results Page Setting Guide.

= 2.18.0 =
[ Add Function ] Added the ability to set a fixed page as the search results page from VK Filter Search settings.

= 2.17.1 =
[ Bug Fix ][ VK Filter Search Pro / VK Taxonomy Search Pro ] Fix accordion and collapse bug.

= 2.17.0 =
[ Specification Change ] The <br> tag is also allowed in the label input field.
[ Specification Change ] add .vkfs__label-name-inner tag.

= 2.16.0 =
[ Add Setting ] add Accordion Setting
[ Other ] Only <i> and <span> tags are allowed in the label input field, with id, class, and style attributes permitted.

= 2.15.1 =
[ Bug Fix ] Fix XSS ( Restrict tags that can be used in the label input field ).
[ Bug Fix ] Fixed an issue where using Japanese characters in custom color names in block themes caused class names to break and the colors not to apply.

= 2.15.0 =
[ Specification Change ][ VK Filter Search ( Pro ) / Call Filter Search ] Disable submit button on editing screen.
[ Specification Change ][ VK Keyword Search ] Enable AND search even when keywords are separated by full-width spaces.
[ Specification Change ][ Search Title ] Change the editor component from Button Group to Toggle Group Control.
[ Other ][ Compatibility with 6.8 ] Updated to handle the deprecation of __experimentalBoxControl and use OldBoxControl or NewBoxControl accordingly.
[ Bug Fix ][ VK Taxonomy Search Pro ] Fix the console error on the edit screen

= 2.14.1 =
[ Bug Fix ][ Call Filter Search ] Fixed an error when entering additional CSS classes.

= 2.14.0 =
[ Specification change ] Fixed the zoom-out toggle not always displaying in the editor toolbar (updated blocks.json API version from 2 to 3).
[ Specification Change ][ VK Filter Search Pro ] Add class "termid-XX" to li tag.
[ Design Bug Fix ][ Taxonomy Search Pro ] Fixed the position shifting of checkboxes and similar elements caused by a min-height property applied to input tags in the theme's CSS.

= 2.13.0 =
[ Add Setting ][ Search Result Count ] Add font-style / font-weight of number setting.

= 2.12.0 =
[ Add Block ] Add "Search Result Count" block.
[ Specification Change ][ Search Result Single Order ] So that only one can be installed  ( Pro version ).
[ Specification Change ][ VK Filter Search / Pro ] Supports color, background, padding, border.
[ Bug Fix ][ Call Filter Search Form ] Fix the behavior of block when selected post does not exists.
[ Bug Fix ][ Search Title ] Fix warning when specify term that doesn't exist.

= 2.11.2 =
[ Bug Fix ][ Taxonomy Search Pro ] Fix the behavior of stage dropdown when selecting "any".

= 2.11.1 =
[ Specification Change ] Fix block placed at the bottom.

= 2.11.0 =
[ Specification Change ][ VK Filter Search / Pro ] Fix block category and placed at the top.
[ Design bug fix ] When the icon tag is input into the label name input field, adjust it to create a margin to the right of the icon ( Pro version ).

= 2.10.0 =
[ Add Setting ][ Taxnomy Search Pro] Add accordion setting
[ Add Setting ][ VK Taxonomy Search Pro ] Add multi-layered dropdown
[ Specification Change ][ VK Filter Search / Pro ] Change to allow specifying the vertical margin
[ Bug fix ][ Auto Count ] Fixed search result count when using dropdowns and radio buttons

= 2.9.0 =
[ Specification Change ][ Block Layout Setting ] Unified the block width settings to be configured from the upper panel of the sidebar.
[ Bug fix ] Fixed the PHP warning on the edit screen of the post type "VK Filter Search."
[ Design bug fix ][ VK Post Date Search Pro ] Modify it so that the calendar icon is not displayed when the display area is narrow.
[ Design bug fix ][ VK Taxonomy Search Pro ] Fixed the misalignment of the active position of the radio button.
[ Design bug fix ][ VK Taxonomy Search Pro ] Fixed the misalignment of the active position of the checkbox.
[ Design bug fix ][ VK Taxonomy Search Pro ] Added a 0 margin-top specification to the li tags of each item because the margin-top varied depending on the theme, requiring additional CSS.

= 2.8.1 =
[ Translate ] Text and translate adjustment

= 2.8.0 =
[ Add Block ] Add Search Result Title Block
[ Specification Change ][ Search Result Form ] Add Setting to Force search results to be displayed
[ Bug fix ][ Taxonomy Post Count ] Fixed keyword not being taken into account.

= 2.7.2 =
[ Bug fix ] Fixed an issue where allowedBlocks could not be modified by wp.hooks.addFilter

= 2.7.1 =
[ Bug fix ][ Call Filter Search ] Fix search results were not displayed even if "Display form on search results page" was enabled.

= 2.7.0 =
[ Specification Change ] Change dashboard icon.
[ Bug fix ][ Call Filter Search ] Fix search results were displayed on the first search even if "Display form on search results page" was disabled.
[ Bug fix ] Fixed a bug in the title filter.
[ Bug fix ] Fixed the JavaScript that controls the form

= 2.6.0 =
[ Specification Change ][ Pro ] Cancel forced linkage of some setting items.
[ Specification Change ][ Pro ] Attend to I18N Improvements in 6.5.
[ Bug fix ][ Pro ] Fixed an issue where elements would overflow when the column width method was set to 'minimum width' but the minimum width was not specified.
[ Bug fix ] Fix Block Registration Error ( Already Registerd. ).

= 2.5.3 =
[ Bug fix ][ Pro ] Fix post count logic of category / post_tag.
[ Bug fix ][ Pro ] Fix search result url logic.

= 2.5.2 =
[ Bug fix ][ Pro ] Fix count changing when auto count disable and auto count logic.
[ Bug fix ][ Call Filter Search ] The script that maintains the form is now loaded even if you do not select Show in search results.

= 2.5.1 =
[ Other ] Fix translation

= 2.5.0 =
[ Add function ] Fix title tag of search result screen.
[ Bug Fix ] Fix Error when activate this plugin.

= 2.4.2 =
[ Bug fix ][ Custom Field Search (beta) ] Fixed a bug the design of the Custom Field Form to break.
[ Bug fix ][ Custom Field Search (beta) ] Corrected the label names for field types in custom fields.
[ Bug fix ] Improve to automatically add margins when the minimum width and GAP are not specified, with a minimum maintenance width specified.

= 2.4.1 =
[ Bug fix ] Fixed a bug affecting search results in version 2.4.0, where the Filter Search Block was directly set to a post without using the Call Filter Search Pro Block.

= 2.4.0 =
[ Specification Change ][ Custom Field Search (beta) ] Compatible with date/time/date/time/numeric values.
[ Specification Change ][ Post Date Search ] Add Setting of min date / max date.
[ Specification Change ] Display warning on forms created in old format.
[ Other ] Composer Update ( Plugin Update Checker 5.0 -> 5.3 etc )

= 2.3.3 =
[ Specification Change ] Added filter hooks for URLs related to search results such as form action attributes.

= 2.3.2 =
[ Bug fix ] Fix XSS.

= 2.3.1 =
Change test version

= 2.3.0 =
[ Add function ] Added a minimum width specification to the column width setting method.
[ Bug fix ][ Call filter search block ] Fixed the display issue with the edit button.
[ Bug fix ] Fixed an issue where the post type archive form was displayed on the search results screen.

= 2.2.3 =
[ Add function ][ Taxonomy ( Pro ) ] Add Setting of auto post counts when the form will be submited.
[ Specification Change ] Forms on Posts with statuses other than private and publish and future will not display on post-type-archive screen and search-result screen.
[ Bug fix ] We have fixed the error that occurred when placing it on the widget screen.

= 2.1.1 =
[ Other ] Version only

= 2.1.0 =
[ Add function ] Add Setting of Direct search ( Auto Submit ) that when you change pulldown or checkbox or radio-button, the form will be submited.
[ Specification Change ] Force load javascript for redirection on header.
[ Specification Change ] Allow heading tag on the form of search result or post type archive screen.

= 2.0.6 =
[ Bug fix ] Allow Inline Style on Search Result Form and Post Type Archive form.

= 2.0.5 =
[ Bug fix ] Fix no Filter Search Post Type Error

= 2.0.0 =
[ Add function ] Add Filter Search post type and add block that call post of Filter Search post type.
[ Bug fix ] Fixed the style of checkboxes and radio buttons so that the last item is to the left.
[ Bug fix ][ Taxonomy ( Pro Only )] Fix the behavior of "Choose filter setting".

= 1.14.3 =
[ Bug fix ] Fix submit button font size setting.

= 1.14.2 =
[ Bug fix ] Allow button's style when html escaped.

= 1.14.1 =
[ Bug fix ] Allow i tag when html escaped.

= 1.14.0 =
[ Add Setting ][ Pro ] Add submit button style setting.

= 1.13.2 =
[ Specification Change ][ Checkbox / Radio ( Pro Only )] Remove unnecessary id in input tag
[ Bug fix ] Delete undeletable form data.
[ Bug fix ] When curent screen is site-editor or widget-editor, delete setting for display search form on search result screen or post-type-archive screen.

= 1.13.1 =
[ Specification Change ] Change Version Only.

= 1.13.0 =
[ Add function ][ Search Result Single Order Pro ] Add Outer Column Setting
[ Other ] Lightweight data acquisition process
[ Other ] Fixed XSS vulnerability

= 1.12.1 =
[ Add Setting ][ Pro ][ Taxonomy ] Add "OPTION LABEL FOR NON-SELECTED" Setting for pulldown and radio button
[ Other ] Add PHPUnit Fatal error test
[ Other ] Change require WordPress Version 5.9+
[ Other ] Edit label name tuning
[ Other ] Update Plugin Update Checker 5.0

= 1.11.0 =
[ Add function ][ Pro ][ Taxonomy ] Added a function to let users choose AND search or OR search when checkbox is specified in taxonomy block.
[ Add function ][ Pro ][ Taxonomy ] Add two options show post counts & hide empty terms.

= 1.10.14 =
[ Specification Change ] Change Version Only.

= 1.10.13 =
[ Bug fix ][ Pro ] Fix getting post_meta method.

= 1.10.12 =
[ Specification Change ] Change Version Only.

= 1.10.11 =
[ Bug fix ] Fix WordPress 5.8 Fatal Error

= 1.10.10 =
[ Design Bug fix ] Adjusted the width of the text between dates

= 1.10.9 =
[ Bug Fix ] Theme hook array fire at after_theme_setup@10
[ Bug Fix ] Load Blocks on init@11

= 1.10.8 =
[ Bug Fix ] Fix VK Taxonomy Search Block Error ( Free Only ).

= 1.10.3 =
[ Bug Fix ] Corresponds to block widget.
[ Bug Fix ] add patch for WordPress 6.0

= 1.10.2 =
[ Bug Fix ] fix Custom Field Sort of Number and Character.

= 1.10.1 =
[ Bug Fix ] Don't see undefined in empty text fields on the second and subsequent pages of search results.

= 1.10.0 =
[ Add Block ] Add Search Result Single Order Block ( Pro Only )

= 1.9.2 =
[ Bug fix ] Fix alert for block themes.

= 1.9.1 =
[ Specification Change ] fix Custom Field Block Choice System. ( Pro Only )
[ Specification Change ] Corresponds to block themes.
[ Design Bug fix ] Fix front style when enable block separate loading

= 1.8.1 =
[ Bug fix ] Fix submit button style for Free.

= 1.8.0 =
[ Specification Change ] Add second field around text setting
[ Specification Change ] Change 'Do not specify xx' to 'Any'
[ Bug fix ] Fix input / option label on search form
[ Bug fix ] Fix Custom Field Block Label ( Pro Only )

= 1.7.2 =
[ Bug fix ] Fix Archive page icon

= 1.7.1 =
[ Bug fix ] Fix Archive page button

= 1.7.0 =
[ Specification Change ] change can use fontawesome html tags in search button

= 1.6.1 =
[ Specification Change ] change version only

= 1.6.0 =
[ Add block ] Add custom field search block ( Beta ) ( Pro Only )
[ Bug fix ] Fix Translate ( Free Only )

= 1.5.6 =
[ Specification Change ] change version only

= 1.5.5 =
[ Specification Change ] change version only

= 1.5.4 =
[ Specification Change ] change version only

= 1.5.3 =
[ Specification Change ] change can use fontawesome html tags in label

= 1.5.2 =
[ Deploy ] fix Deployment

= 1.5.1 =
[ Deploy ] fix Deployment

= 1.5.0 =
[ Add Function ] Add Date Filter ( Pro Only )

= 1.4.0 =
[ Add Function ] Add Radio button and check box column control ( Pro Only )
[ Spechification Change ] Change css selector strongth for cope with other theme

= 1.3.4 =
[ Bug fix ] Fix script for redirect after search

= 1.3.3 =
[ Bug fix ] Fix script for redirect after search

= 1.3.2 =
[ Other ] change version

= 1.3.1 =
[ Other ] Cope with WordPress 5.8

= 1.3.0 =
[ Specification Change ] Change redirect method php to javascript.
[ Specification Change ] Change checkbox / radio layout for mobile ( Pro Only )
[ Specification Change ] No need for free version.

= 1.2.0 =
[ Add Function ] Add setting of inner block width.
[ Bug Fix ] Remove unnecessary CSS

= 1.1.5 =
[ Bug Fix ] Fix arguments of functions on block.

= 1.1.4 =
[ Specification Change ] Change Version Only.

= 1.1.3 =
[ Specification Change ] Fix PHP 8.0 Notice of functions.
[ Bug fix ] Fix search results display ul li.

= 1.1.2 =
[ Specification Change ] Change Version Only.

= 1.1.1 =
[ Specification Change ] Fix all blocks of block.json for Block Directory.

= 1.1.0 =
[ Specification Change ] Change icons
[ Bug fix ] Cope with WordPress 5.7

= 1.0.3 =
[ Bug fix ] Fix css class of dropdown on custom taxonopmy.

= 1.0.2 =
[ Bug fix ] Fix Layout bug on Safari (gap)

= 1.0.0 =
[ Specification Change ] Requires at least: 5.6
[ Specification Change ] Use wp_dropdown_categories

= 0.6.5 =
[ Specification Change ] Change script of query.

= 0.6.4 =
[ Bug fix ] If Post type is not selected, result page is not for any post type.

= 0.6.3 =
[ Specification Change ] Change Config file

= 0.6.2 =
[ Specification Change ] Delete needless code

= 0.6.1 =
[ Specification Change ] Config file

= 0.6.0 =
[ Specification Change ] Button design

= 0.5.2 =
[ Bug fix ] If options is empty, Warning is appear

= 0.5.1 =
[ Bug fix ] If options is empty, Warning is appear

= 0.5.0 =
[ Add Function ] Display to post type archive page

= 0.4.21 =
[ Other ] Change Sentence.

= 0.4.20 =
[ Bug fix ] Fix Error.

= 0.4.19 =
[ Other ] Change File Name.

= 0.4.18 =
[ Bug fix ] Try Taxonomy Search Translate

= 0.4.17 =
[ Bug fix ] fix Taxonomy Search Translate

= 0.4.16 =
[ Bug fix ] fix @wordpress/i18n import

= 0.4.15 =
[ Other ] fix fatal error

= 0.4.14 =
[ Other ] bug fix

= 0.4.13 =
[ Other ] build only

= 0.4.12 =
[ Bug fix ] fix translate function and deploy settings

= 0.4.11 =
[ Bug fix ] fix translate function

= 0.4.10 =
[ Other ] build only

= 0.4.9 =
[ Bug fix ] fix translate function

= 0.4.8 =
[ Bug fix ] fix translate function

= 0.4.7 =
[ Bug fix ] fix translate function

= 0.4.6 =
[ Bug fix ] fix translate function

= 0.4.5 =
[ Bug fix ] fix translate function

= 0.4.4 =
[ Bug fix ] fix translate function

= 0.4.3 =
[ Bug fix ] fix translate function

= 0.4.2 =
[ Bug fix ] delete translate file

= 0.4.1 =
[ Bug fix ] Query bug fix

= 0.4.0 =
[ Specification Change ] Change logic of display the search box to search result page.

= 0.3.2 =
[ Bug fix ] fix console error.

= 0.3.1 =
[ Specification Change ] padding and margin tuning

= 0.3.0 =
[ Specification Change ] padding and margin tuning

= 0.2.3 =
[ Other ] Rebuild only

= 0.2.2 =
[ Bug fix ] fit syntax error

= 0.2.1 =
[ Bug fix ] fit syntax error

= 0.2.0 =
[ Add function ] Can be add search form in result page.

= 0.1.0 =
* Initial release.
