  <!-- <meta name="subject" content="Travis">
       <meta name="copyright" content="sobhanaz">
       <meta name="author" content="sobhanaz">
       <meta name="designer" content="sobhanaz">
       <meta name="owner" content="sobhanaz">
-->

  <?php

    function url_encode_full($value)
    {
        return implode("", array_map(function ($i) {
            return sprintf("%%%X", ord($i));
        }, str_split($value)));
    }
