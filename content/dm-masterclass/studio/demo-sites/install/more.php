<?php
// Steps between two recordings that are not filmed. Usage (in the WordPress folder): php more.php <step> [...]
$_SERVER['HTTP_HOST']='northlight.example'; $_SERVER['REQUEST_URI']='/'; $_SERVER['HTTPS']='on'; define('WP_HTTP_BLOCK_EXTERNAL',true);
require getcwd().'/wp-load.php'; require_once ABSPATH.'wp-admin/includes/plugin.php'; require_once ABSPATH.'wp-admin/includes/image.php';
$A=dirname(__DIR__).'/assets/'; $me=get_users(['role'=>'administrator'])[0]; wp_set_current_user($me->ID);
$p=fn($t)=>"<!-- wp:paragraph --><p>$t</p><!-- /wp:paragraph -->\n\n"; $h=fn($t)=>"<!-- wp:heading --><h2 class=\"wp-block-heading\">$t</h2><!-- /wp:heading -->\n\n";
$ul=fn($L)=>'<!-- wp:list --><ul class="wp-block-list">'.implode('',array_map(fn($x)=>"<!-- wp:list-item --><li>$x</li><!-- /wp:list-item -->",$L))."</ul><!-- /wp:list -->\n\n";
$add=fn($t,$c,$o=[])=>wp_insert_post(wp_slash($o+['post_type'=>'page','post_title'=>$t,'post_content'=>$c,'post_status'=>'publish','post_author'=>$me->ID]));
foreach(array_slice($argv,1) as $step) switch($step){
 case 'cookies': $e=time()+86400*3; $tk=WP_Session_Tokens::get_instance($me->ID)->create($e); $out=[];
  foreach([['secure_auth',SECURE_AUTH_COOKIE,'/wp-admin'],['secure_auth',SECURE_AUTH_COOKIE,'/wp-content/plugins'],['logged_in',LOGGED_IN_COOKIE,'/']] as [$s,$n,$pa]) $out[]=['name'=>$n,'value'=>wp_generate_auth_cookie($me->ID,$e,$s,$tk),'domain'=>'northlight.example','path'=>$pa,'secure'=>true,'httpOnly'=>true];
  echo json_encode($out); break;
 case 'quiet': // no welcome guides, tips or advertising of the plugins
  update_user_meta($me->ID,'wp_persisted_preferences',['core'=>['isComplementaryAreaVisible'=>true,'enableChoosePatternModal'=>false],'core/edit-post'=>['welcomeGuide'=>false,'fullscreenMode'=>false,'metaBoxesMainIsOpen'=>false],'core/edit-site'=>['welcomeGuide'=>false,'welcomeGuideStyles'=>false,'welcomeGuidePage'=>false,'welcomeGuideTemplate'=>false],'_modified'=>gmdate('c')]);
  update_user_meta($me->ID,'show_welcome_panel',0); update_user_meta($me->ID,'metaboxhidden_dashboard',['dashboard_primary','dashboard_quick_press','dashboard_site_health','wpseo-dashboard-overview','wpseo-wincher-dashboard-overview','wpforms_reports_widget_lite','rg_forms_dashboard']);
  update_option('show_avatars',0); update_option('wpforms_challenge',['status'=>'skipped','step'=>0,'user_id'=>$me->ID,'form_id'=>0,'embed_page'=>0,'started_date_gmt'=>'','finished_date_gmt'=>'','seconds_spent'=>0,'seconds_left'=>300,'feedback_sent'=>false,'feedback_contact_me'=>false,'window_closed'=>'1']); delete_transient('wpforms_activation_redirect'); break;
 case 'lockdown': // installed like the two plugins before it; without its pop-up tips
  $z=new ZipArchive; $z->open((getenv('ZIP')?:'/tmp/w8/zip').'/login-lockdown.zip'); $z->extractTo(WP_PLUGIN_DIR); $z->close(); foreach(new RecursiveIteratorIterator(new RecursiveDirectoryIterator(WP_PLUGIN_DIR.'/login-lockdown',FilesystemIterator::SKIP_DOTS),RecursiveIteratorIterator::SELF_FIRST) as $f) chown($f,'www-data'); chown(WP_PLUGIN_DIR.'/login-lockdown','www-data');
  wp_cache_flush(); $r=activate_plugin('login-lockdown/loginlockdown.php'); if(is_wp_error($r)) echo $r->get_error_message(); update_option('loginlockdown_pointers',[]); break;
 case 'drawer': $q=get_user_meta($me->ID,'wp_persisted_preferences',true); $q['core/edit-post']['metaBoxesMainOpenHeight']=330; update_user_meta($me->ID,'wp_persisted_preferences',$q); break;
 case 'category': wp_insert_term('Website tips','category'); break;
 case 'services': $s=$add('Services',$p('One team for your visibility: choose the service that fits your goal.').$ul(['SEO services: be found in search results','Website design: a fast and clear website','Google Ads: reach people who are searching','Meta Ads: reach people on social media']));
  $add('SEO Services',$p('We help small businesses to be found by people nearby.').$h('What is included').$ul(['A technical check of your website','Useful content for your customers','One clear report every month']).$h('How we work').$p('We begin with your customers, and with the words that they use.'),['post_parent'=>$s,'post_name'=>'seo-services']);
  $add('Website Design',$p('A fast, clear website that you can update yourself.').$h('What is included').$ul(['Structure and wireframe','Design and texts','A short training']),['post_parent'=>$s]);
  $add('Meta Ads',$p('Campaigns on Facebook and Instagram, with clear goals.').$h('What is included').$ul(['Campaign plan','Pictures and texts','A monthly report']),['post_parent'=>$s]); $add('Blog',''); break;
 case 'homemore': $x=get_page_by_path('home'); $im=fn($f)=>0;
  $c='<!-- wp:heading {"textAlign":"center"} --><h2 class="wp-block-heading has-text-align-center">What we do</h2><!-- /wp:heading --><!-- wp:columns --><div class="wp-block-columns">';
  foreach([['SEO','Be found in search results.','services/seo-services'],['Websites','A fast and clear website.','services/website-design'],['Adverts','Reach the right people.','services/google-ads']] as [$a,$b,$u]) $c.='<!-- wp:column {"style":{"border":{"radius":"12px"},"spacing":{"padding":{"top":"24px","right":"24px","bottom":"24px","left":"24px"}}},"backgroundColor":"accent-5"} --><div class="wp-block-column has-accent-5-background-color has-background" style="border-radius:12px;padding-top:24px;padding-right:24px;padding-bottom:24px;padding-left:24px"><!-- wp:heading {"level":3} --><h3 class="wp-block-heading">'.$a.'</h3><!-- /wp:heading --><!-- wp:paragraph --><p>'.$b.' <a href="/'.$u.'/">Read more</a></p><!-- /wp:paragraph --></div><!-- /wp:column -->';
  wp_update_post(wp_slash(['ID'=>$x->ID,'post_content'=>$x->post_content."\n\n".$c.'</div><!-- /wp:columns -->'])); break;
}
