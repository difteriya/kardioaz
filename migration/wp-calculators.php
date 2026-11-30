<?php
/**
 * Plugin Name: kardio.az calculators
 * Description: "Kalkulyatorlar" post type for cms.kardio.az. The doctor adds an
 *   HTML calculator (title, what it measures, short description, HTML code);
 *   the Next.js site lists it at /kalkulyatorlar and renders the HTML in a
 *   sandboxed iframe. Read through /wp-json/wp/v2/kalkulyator.
 *
 * INSTALL: drop this file in wp-content/mu-plugins/wp-calculators.php
 *   (alongside wp-headless-guard.php). No activation needed.
 *
 * The HTML field may contain <script>. Only users with the unfiltered_html
 * capability (Administrator on a single site) can change it; for anyone else
 * the saved HTML is kept as-is.
 */

if (!defined('ABSPATH')) {
    exit;
}

add_action('init', function () {
    register_post_type('kalkulyator', [
        'labels' => [
            'name'          => 'Kalkulyatorlar',
            'singular_name' => 'Kalkulyator',
            'add_new_item'  => 'Yeni kalkulyator',
            'edit_item'     => 'Kalkulyatora düzəliş',
            'all_items'     => 'Bütün kalkulyatorlar',
        ],
        'public'              => false,
        'show_ui'             => true,
        'show_in_menu'        => true,
        'menu_icon'           => 'dashicons-calculator',
        'supports'            => ['title', 'page-attributes'], // menu_order = list position
        'show_in_rest'        => true,
        'rest_base'           => 'kalkulyator',
        'publicly_queryable'  => false,
        'rewrite'             => false,
        'has_archive'         => false,
    ]);

});

/**
 * `public => false` hides the type from anonymous REST, so serve it through a
 * dedicated read-only route that returns only published calculators.
 */
add_action('rest_api_init', function () {
    register_rest_route('kardio/v1', '/calculators', [
        'methods'             => 'GET',
        'permission_callback' => '__return_true',
        'callback'            => function () {
            $posts = get_posts([
                'post_type'      => 'kalkulyator',
                'post_status'    => 'publish',
                'posts_per_page' => 100,
                'orderby'        => ['menu_order' => 'ASC', 'title' => 'ASC'],
            ]);
            return array_map('kardio_calculator_payload', $posts);
        },
    ]);
});

function kardio_calculator_payload($post) {
    return [
        'id'          => $post->ID,
        'slug'        => $post->post_name,
        'title'       => html_entity_decode(get_the_title($post), ENT_QUOTES, 'UTF-8'),
        'measures'    => (string) get_post_meta($post->ID, '_kc_measures', true),
        'description' => (string) get_post_meta($post->ID, '_kc_description', true),
        'html'        => (string) get_post_meta($post->ID, '_kc_html', true),
        'order'       => (int) $post->menu_order,
        'modified'    => get_post_modified_time('c', true, $post),
    ];
}

add_action('add_meta_boxes', function () {
    add_meta_box('kc_fields', 'Kalkulyator məlumatları', function ($post) {
        wp_nonce_field('kc_save', 'kc_nonce');
        $measures = get_post_meta($post->ID, '_kc_measures', true);
        $desc     = get_post_meta($post->ID, '_kc_description', true);
        $html     = get_post_meta($post->ID, '_kc_html', true);
        $canHtml  = current_user_can('unfiltered_html');
        ?>
        <p><label><strong>Nəyi ölçür?</strong> (siyahıda görünür, maks. 200 simvol)<br>
            <input type="text" name="kc_measures" maxlength="200" style="width:100%" value="<?php echo esc_attr($measures); ?>"
                   placeholder="Növbəti 10 ildə ürək-damar hadisəsi riskini"></label></p>
        <p><label><strong>Qısa təsvir</strong> (istəyə bağlı)<br>
            <textarea name="kc_description" rows="3" maxlength="600" style="width:100%"><?php echo esc_textarea($desc); ?></textarea></label></p>
        <p><label><strong>HTML kod</strong> — tam sənəd və ya fraqment, CSS və JavaScript daxil ola bilər<br>
            <textarea name="kc_html" rows="18" style="width:100%;font-family:monospace" <?php echo $canHtml ? '' : 'readonly'; ?>><?php echo esc_textarea($html); ?></textarea></label></p>
        <?php if (!$canHtml) : ?><p><em>HTML yalnız administrator tərəfindən dəyişdirilə bilər.</em></p><?php endif; ?>
        <p>Keçid (slug) yazının "Keçid" sahəsindən götürülür: <code>/kalkulyatorlar/<em>slug</em></code></p>
        <?php
    }, 'kalkulyator', 'normal', 'high');
});

add_action('save_post_kalkulyator', function ($postId) {
    if (!isset($_POST['kc_nonce']) || !wp_verify_nonce($_POST['kc_nonce'], 'kc_save')) return;
    if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) return;
    if (!current_user_can('edit_post', $postId)) return;

    update_post_meta($postId, '_kc_measures', mb_substr(sanitize_text_field(wp_unslash($_POST['kc_measures'] ?? '')), 0, 200));
    update_post_meta($postId, '_kc_description', mb_substr(sanitize_textarea_field(wp_unslash($_POST['kc_description'] ?? '')), 0, 600));
    if (current_user_can('unfiltered_html') && isset($_POST['kc_html'])) {
        // wp_unslash only: any sanitizer here would strip the <script> the calculator needs.
        update_post_meta($postId, '_kc_html', mb_substr(wp_unslash($_POST['kc_html']), 0, 200000));
    }
});

/**
 * Tell the Next.js site to purge its cache when a calculator changes.
 * Set KARDIO_REVALIDATE_URL and KARDIO_REVALIDATE_SECRET in wp-config.php
 * (same secret as REVALIDATE_SECRET on the Next.js side). Silent no-op if unset;
 * the site still refreshes hourly.
 */
function kardio_calculator_purge() {
    if (!defined('KARDIO_REVALIDATE_URL') || !defined('KARDIO_REVALIDATE_SECRET')) return;
    wp_remote_post(KARDIO_REVALIDATE_URL, [
        'timeout'  => 5,
        'blocking' => false,
        'headers'  => ['x-revalidate-secret' => KARDIO_REVALIDATE_SECRET],
    ]);
}
add_action('save_post_kalkulyator', function ($postId, $post) {
    if (wp_is_post_revision($postId)) return;
    kardio_calculator_purge();
}, 20, 2);
add_action('trashed_post', function ($postId) {
    if (get_post_type($postId) === 'kalkulyator') kardio_calculator_purge();
});

/**
 * One-time seed: adds the cardiovascular risk calculator that used to live only
 * on the home page. Runs once (flag kept in options), so a calculator the doctor
 * later edits, unpublishes or deletes is never recreated.
 */
add_action('admin_init', function () {
    if (get_option('kc_seeded_risk') || !current_user_can('unfiltered_html')) return;
    update_option('kc_seeded_risk', 1, false);
    if (get_page_by_path('urek-damar-riski', OBJECT, 'kalkulyator')) return;
    $id = wp_insert_post([
        'post_type'   => 'kalkulyator',
        'post_status' => 'publish',
        'post_title'  => 'Ürək-damar riski kalkulyatoru',
        'post_name'   => 'urek-damar-riski',
    ]);
    if (!$id || is_wp_error($id)) return;
    update_post_meta($id, '_kc_measures', 'Növbəti 10 ildə ürək-damar hadisəsi (infarkt, insult və s.) riskini');
    update_post_meta($id, '_kc_description', 'Framingham 10 illik risk modeli. 30–74 yaş və əvvəldən ürək-damar xəstəliyi olmayan şəxslər üçün.');
    update_post_meta($id, '_kc_html', <<<'KC_SEED_HTML'
<!DOCTYPE html>
<html lang="az">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ürək-damar riski kalkulyatoru</title>
</head>
<body>

<!-- ===== KALKULYATORUN BAŞLANĞICI: bu hissəni saytınıza kopyalayın ===== -->
<div class="kr-widget" id="kr-widget">
<style>
.kr-widget{--kr-accent:#c0392b;--kr-bg:#ffffff;--kr-soft:#f6f7f9;--kr-text:#1f2933;--kr-muted:#6b7785;--kr-border:#dde1e6;
  max-width:640px;margin:0 auto;padding:24px;background:var(--kr-bg);color:var(--kr-text);border:1px solid var(--kr-border);
  border-radius:16px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;line-height:1.5;box-sizing:border-box}
.kr-widget *{box-sizing:border-box}
.kr-widget h2{margin:0 0 4px;font-size:1.4rem}
.kr-widget .kr-sub{margin:0 0 20px;color:var(--kr-muted);font-size:.92rem}
.kr-widget .kr-row{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.kr-widget .kr-field{margin-bottom:14px}
.kr-widget label,.kr-widget .kr-label{display:block;font-size:.85rem;font-weight:600;margin-bottom:5px}
.kr-widget input[type=number],.kr-widget select{width:100%;padding:10px 12px;font-size:1rem;border:1px solid var(--kr-border);border-radius:10px;background:var(--kr-bg);color:var(--kr-text)}
.kr-widget input:focus,.kr-widget select:focus{outline:2px solid var(--kr-accent);outline-offset:1px}
.kr-widget .kr-seg{display:flex;gap:8px}
.kr-widget .kr-seg label{flex:1;margin:0;font-weight:500}
.kr-widget .kr-seg input{position:absolute;opacity:0;pointer-events:none}
.kr-widget .kr-seg span{display:block;text-align:center;padding:10px;border:1px solid var(--kr-border);border-radius:10px;cursor:pointer;background:var(--kr-bg)}
.kr-widget .kr-seg input:checked+span{background:var(--kr-accent);border-color:var(--kr-accent);color:#fff}
.kr-widget .kr-seg input:focus-visible+span{outline:2px solid var(--kr-accent);outline-offset:2px}
.kr-widget .kr-hint{font-size:.78rem;color:var(--kr-muted);margin-top:3px}
.kr-widget button.kr-btn{width:100%;padding:13px;font-size:1rem;font-weight:600;color:#fff;background:var(--kr-accent);border:0;border-radius:10px;cursor:pointer;margin-top:6px}
.kr-widget button.kr-btn:hover{filter:brightness(.92)}
.kr-widget .kr-err{display:none;margin-top:12px;padding:10px 12px;background:#fdecea;color:#8a1f17;border-radius:10px;font-size:.88rem}
.kr-widget .kr-result{display:none;margin-top:22px;padding:20px;background:var(--kr-soft);border-radius:14px}
.kr-widget .kr-pct{font-size:2.6rem;font-weight:700;line-height:1}
.kr-widget .kr-cat{display:inline-block;margin-top:8px;padding:4px 12px;border-radius:999px;font-weight:600;font-size:.88rem;color:#fff}
.kr-widget .kr-bar{position:relative;height:12px;margin:18px 0 6px;border-radius:999px;background:linear-gradient(90deg,#2e9e5b 0%,#2e9e5b 33%,#e8a317 33%,#e8a317 66%,#c0392b 66%,#c0392b 100%)}
.kr-widget .kr-marker{position:absolute;top:-5px;width:4px;height:22px;background:var(--kr-text);border-radius:2px;transform:translateX(-50%);transition:left .5s ease}
.kr-widget .kr-scale{display:flex;justify-content:space-between;font-size:.72rem;color:var(--kr-muted)}
.kr-widget .kr-msg{margin:16px 0 0;font-size:.95rem}
.kr-widget .kr-tips{margin:12px 0 0;padding-left:20px;font-size:.9rem}
.kr-widget .kr-tips li{margin-bottom:4px}
.kr-widget .kr-note{margin-top:18px;font-size:.76rem;color:var(--kr-muted)}
@media(max-width:480px){.kr-widget{padding:16px}.kr-widget .kr-row{grid-template-columns:1fr}}
</style>

<h2>Ürək-damar riski kalkulyatoru</h2>
<p class="kr-sub">Növbəti 10 ildə ürək-damar hadisəsi (infarkt, insult, ürək çatmazlığı və s.) riskinin təxmini qiymətləndirilməsi.</p>

<form id="kr-form" novalidate>
  <div class="kr-row">
    <div class="kr-field">
      <span class="kr-label">Cins</span>
      <div class="kr-seg">
        <label><input type="radio" name="kr-sex" value="m" checked><span>Kişi</span></label>
        <label><input type="radio" name="kr-sex" value="f"><span>Qadın</span></label>
      </div>
    </div>
    <div class="kr-field">
      <label for="kr-age">Yaş (30–74)</label>
      <input type="number" id="kr-age" min="30" max="74" inputmode="numeric" placeholder="məs. 52">
    </div>
  </div>

  <div class="kr-field">
    <label for="kr-unit">Xolesterol ölçü vahidi</label>
    <select id="kr-unit">
      <option value="mmol">mmol/L</option>
      <option value="mgdl">mg/dL</option>
    </select>
  </div>

  <div class="kr-row">
    <div class="kr-field">
      <label for="kr-tc">Ümumi xolesterol</label>
      <input type="number" id="kr-tc" step="0.1" inputmode="decimal" placeholder="məs. 5.2">
    </div>
    <div class="kr-field">
      <label for="kr-hdl">HDL xolesterol</label>
      <input type="number" id="kr-hdl" step="0.1" inputmode="decimal" placeholder="məs. 1.2">
    </div>
  </div>

  <div class="kr-field">
    <label for="kr-sbp">Sistolik qan təzyiqi (mm c.süt.)</label>
    <input type="number" id="kr-sbp" min="90" max="200" inputmode="numeric" placeholder="məs. 135">
    <div class="kr-hint">Təzyiqin yuxarı göstəricisi.</div>
  </div>

  <div class="kr-row">
    <div class="kr-field">
      <span class="kr-label">Təzyiq dərmanı qəbul edirsiniz?</span>
      <div class="kr-seg">
        <label><input type="radio" name="kr-bp" value="0" checked><span>Xeyr</span></label>
        <label><input type="radio" name="kr-bp" value="1"><span>Bəli</span></label>
      </div>
    </div>
    <div class="kr-field">
      <span class="kr-label">Siqaret çəkirsiniz?</span>
      <div class="kr-seg">
        <label><input type="radio" name="kr-smoke" value="0" checked><span>Xeyr</span></label>
        <label><input type="radio" name="kr-smoke" value="1"><span>Bəli</span></label>
      </div>
    </div>
  </div>

  <div class="kr-field">
    <span class="kr-label">Şəkərli diabet var?</span>
    <div class="kr-seg">
      <label><input type="radio" name="kr-dm" value="0" checked><span>Xeyr</span></label>
      <label><input type="radio" name="kr-dm" value="1"><span>Bəli</span></label>
    </div>
  </div>

  <button type="submit" class="kr-btn">Riski hesabla</button>
  <div class="kr-err" id="kr-err" role="alert"></div>
</form>

<div class="kr-result" id="kr-result" aria-live="polite">
  <div class="kr-pct" id="kr-pct"></div>
  <div style="color:var(--kr-muted);font-size:.85rem;margin-top:4px">10 illik ürək-damar riski</div>
  <span class="kr-cat" id="kr-cat"></span>
  <div class="kr-bar"><div class="kr-marker" id="kr-marker" style="left:0"></div></div>
  <div class="kr-scale"><span>0%</span><span>10%</span><span>20%</span><span>30%+</span></div>
  <p class="kr-msg" id="kr-msg"></p>
  <ul class="kr-tips" id="kr-tips"></ul>
</div>

<p class="kr-note">
  Bu kalkulyator Framingham 10 illik ümumi ürək-damar risk modelinə (D'Agostino və b., 2008) əsaslanır və yalnız məlumat xarakteri daşıyır.
  Nəticə həkim müayinəsini və diaqnozu əvəz etmir. Mövcud ürək-damar xəstəliyi olan şəxslər üçün nəzərdə tutulmayıb.
  Qərar üçün həkiminizlə məsləhətləşin.
</p>

<script>
(function(){
  var form=document.getElementById('kr-form'),
      err=document.getElementById('kr-err'),
      res=document.getElementById('kr-result'),
      unit=document.getElementById('kr-unit'),
      tc=document.getElementById('kr-tc'),
      hdl=document.getElementById('kr-hdl');

  function val(name){var e=form.querySelector('input[name="'+name+'"]:checked');return e?e.value:null;}
  function num(id){return parseFloat(document.getElementById(id).value.replace(',','.'));}

  unit.addEventListener('change',function(){
    if(unit.value==='mmol'){tc.step='0.1';tc.placeholder='məs. 5.2';hdl.placeholder='məs. 1.2';}
    else{tc.step='1';tc.placeholder='məs. 200';hdl.placeholder='məs. 46';}
    tc.value='';hdl.value='';
  });

  var M={
    m:{age:3.06117,tc:1.12370,hdl:-0.93263,sbpU:1.93303,sbpT:1.99881,smk:0.65451,dm:0.57367,mean:23.9802,s0:0.88936},
    f:{age:2.32888,tc:1.20904,hdl:-0.70833,sbpU:2.76157,sbpT:2.82263,smk:0.52873,dm:0.69154,mean:26.1931,s0:0.95012}
  };

  function showError(t){err.textContent=t;err.style.display='block';res.style.display='none';}

  form.addEventListener('submit',function(ev){
    ev.preventDefault();
    err.style.display='none';
    var sex=val('kr-sex'),age=num('kr-age'),sbp=num('kr-sbp'),
        tcv=num('kr-tc'),hdlv=num('kr-hdl'),
        treated=val('kr-bp')==='1',smoker=val('kr-smoke')==='1',dm=val('kr-dm')==='1';

    if(isNaN(age)||age<30||age>74){return showError('Yaş 30 ilə 74 arasında olmalıdır.');}
    if(isNaN(sbp)||sbp<90||sbp>200){return showError('Sistolik təzyiq 90 ilə 200 arasında olmalıdır.');}
    if(isNaN(tcv)||isNaN(hdlv)){return showError('Xolesterol dəyərlərini daxil edin.');}

    var tcMg=unit.value==='mmol'?tcv*38.67:tcv,
        hdlMg=unit.value==='mmol'?hdlv*38.67:hdlv;
    if(tcMg<100||tcMg>400){return showError('Ümumi xolesterol dəyəri məqbul aralıqda deyil. Vahidi yoxlayın.');}
    if(hdlMg<20||hdlMg>100){return showError('HDL dəyəri məqbul aralıqda deyil. Vahidi yoxlayın.');}
    if(hdlMg>=tcMg){return showError('HDL ümumi xolesteroldan böyük ola bilməz.');}

    var c=M[sex];
    var sum=c.age*Math.log(age)+c.tc*Math.log(tcMg)+c.hdl*Math.log(hdlMg)
           +(treated?c.sbpT:c.sbpU)*Math.log(sbp)+(smoker?c.smk:0)+(dm?c.dm:0);
    var risk=1-Math.pow(c.s0,Math.exp(sum-c.mean));
    var pct=Math.max(0.1,Math.min(risk*100,99));

    var cat,color,msg;
    if(pct<10){cat='Aşağı risk';color='#2e9e5b';msg='Hazırkı göstəricilərə görə riskiniz aşağıdır. Sağlam həyat tərzini saxlayın və profilaktik müayinələri vaxtaşırı təkrarlayın.';}
    else if(pct<20){cat='Orta risk';color='#e8a317';msg='Riskiniz orta səviyyədədir. Dəyişdirilə bilən risk amillərinin nəzarətə alınması üçün kardioloq məsləhəti faydalı ola bilər.';}
    else{cat='Yüksək risk';color='#c0392b';msg='Riskiniz yüksəkdir. Tezliklə kardioloqa müraciət edib risk amillərini və lazım olan müayinə və müalicə variantlarını müzakirə etməyiniz tövsiyə olunur.';}

    var tips=[];
    if(smoker)tips.push('Siqaretin tərk edilməsi riski ən çox azaldan addımlardandır.');
    if(sbp>=130)tips.push('Qan təzyiqinizi mütəmadi ölçün və hədəf göstəricilər barədə həkimlə danışın.');
    if(tcMg/38.67>=5.0)tips.push('Xolesterol səviyyəsi yüksəkdir: qidalanma və lazım gələrsə müalicə üçün həkimlə məsləhətləşin.');
    if(hdlMg/38.67<(sex==='m'?1.0:1.2))tips.push('HDL ("yaxşı" xolesterol) aşağıdır: fiziki aktivlik onu artırmağa kömək edir.');
    if(dm)tips.push('Diabetin qan şəkəri nəzarəti ürək-damar riskinə birbaşa təsir edir.');
    tips.push('Həftədə ən azı 150 dəqiqə orta intensivlikli fiziki aktivlik və balanslı qidalanma tövsiyə olunur.');

    document.getElementById('kr-pct').textContent=(pct>=30?'30%+':pct.toFixed(1)+'%');
    var catEl=document.getElementById('kr-cat');
    catEl.textContent=cat;catEl.style.background=color;
    document.getElementById('kr-msg').textContent=msg;
    var ul=document.getElementById('kr-tips');ul.innerHTML='';
    tips.forEach(function(t){var li=document.createElement('li');li.textContent=t;ul.appendChild(li);});
    res.style.display='block';
    document.getElementById('kr-marker').style.left=Math.min(pct/30*100,100)+'%';
    res.scrollIntoView({behavior:'smooth',block:'nearest'});
  });
})();
</script>
</div>
<!-- ===== KALKULYATORUN SONU ===== -->

</body>
</html>
KC_SEED_HTML);
});
