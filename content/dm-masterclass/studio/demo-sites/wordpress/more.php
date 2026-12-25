<?php // adds the pages that are created on camera, for the recordings that come later in the lesson: php more.php google-ads meta-ads form
$_SERVER['HTTP_HOST']='northlight.example'; $_SERVER['REQUEST_URI']='/'; require getcwd().'/wp-load.php';
$s=get_posts(['post_type'=>'page','name'=>'services'])[0]->ID;
foreach(['google-ads'=>'Google Ads Management','meta-ads'=>'Meta Ads Management'] as $k=>$t) if(in_array($k,$argv)) wp_insert_post(['post_type'=>'page','post_status'=>'publish','post_author'=>1,'post_parent'=>$s,'post_title'=>$t,'post_content'=>'<!-- wp:paragraph --><p>Reach people who are looking for your service.</p><!-- /wp:paragraph -->']);
if(in_array('form',$argv)) update_option('active_plugins',['northlight-enquiry-form/enquiry-form.php']);
