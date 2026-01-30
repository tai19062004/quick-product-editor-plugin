<?php
if (!defined('ABSPATH'))
    exit;

function qpe_page_products() {
    require plugin_dir_path(__FILE__) . '../views/product-view.php';
}