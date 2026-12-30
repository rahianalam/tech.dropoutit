<?php // The page "Our Team" of lesson 2.10, with a picture that is far too large. Usage (in the WordPress folder): php team.php <original.png> <optimised.webp>
$_SERVER['HTTP_HOST']='northlight.example'; $_SERVER['REQUEST_URI']='/'; $_SERVER['HTTPS']='on'; define('WP_HTTP_BLOCK_EXTERNAL',true);
require getcwd().'/wp-load.php'; require_once ABSPATH.'wp-admin/includes/image.php';
$me=get_users(['role'=>'administrator'])[0]; wp_set_current_user($me->ID); add_filter('intermediate_image_sizes_advanced','__return_empty_array'); add_filter('big_image_size_threshold','__return_false');
$ids=[]; foreach([[$argv[1],'team-meeting-original.png','Team meeting (original)'],[$argv[2],'team-meeting.webp','Team meeting (optimised)']] as [$f,$n,$t]){
 $u=wp_upload_bits($n,null,file_get_contents($f)); $id=wp_insert_attachment(['post_title'=>$t,'post_mime_type'=>wp_check_filetype($n)['type'],'post_status'=>'inherit'],$u['file']); wp_update_attachment_metadata($id,wp_generate_attachment_metadata($id,$u['file'])); update_post_meta($id,'_wp_attachment_image_alt','Our team in a meeting'); $ids[]=[$id,$u['url']]; }
[$a,$url]=$ids[0];
$c="<!-- wp:paragraph --><p>Three people, one goal: more enquiries for small businesses.</p><!-- /wp:paragraph -->\n\n<!-- wp:image {\"id\":$a,\"sizeSlug\":\"full\",\"linkDestination\":\"none\",\"align\":\"wide\"} --><figure class=\"wp-block-image alignwide size-full\"><img src=\"$url\" alt=\"Our team in a meeting\" class=\"wp-image-$a\"/></figure><!-- /wp:image -->\n\n<!-- wp:paragraph --><p>We work in a small team, so you always know who is responsible for your website.</p><!-- /wp:paragraph -->";
echo wp_insert_post(wp_slash(['post_type'=>'page','post_title'=>'Our Team','post_content'=>$c,'post_status'=>'publish','post_author'=>$me->ID]));
