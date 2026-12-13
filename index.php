<?php

$counter_file = './logs/counter.txt';
$counter_log_file = './logs/counter_log.txt';

if (file_exists($counter_file)) {
  $count = (int) file_get_contents($counter_file);
} else {
  $count = 0;
}

$count++;

date_default_timezone_set('Europe/Moscow');

file_put_contents($counter_file, $count);
file_put_contents($counter_log_file, date('Y-m-d H:i:s') . PHP_EOL, FILE_APPEND);

$lastTwo = $count % 100;
$lastDigit = $count % 10;

$lastTwo = $count % 100;
$lastDigit = $count % 10;

if ($lastTwo >= 11 && $lastTwo <= 14) {
  $word = 'раз';
} elseif ($lastDigit >= 2 && $lastDigit <= 4) {
  $word = 'раза';
} else {
  $word = 'раз';
}
?>

<!DOCTYPE html>
<html lang="ru">

<head>
  <meta content="width=device-width, initial-scale=1" name="viewport">
  <meta charset="UTF-8">

  <link rel="icon" type="image/png" href="./img/CounterBig.png">
  <link rel="apple-touch-icon" type="image/png" href="./img/CounterBig.png">

  <link rel="stylesheet" href="./static/style.css">
  <title>Counter</title>
</head>

<body>
  <div class="container">
    <div class="counter-display">
      <span class="counter-prefix">Эту страницу просмотрели </span>
      <span class="number-container">
        <span class="number-prefix"></span>
        <input type="text" class="counter-input" value="<?= $count ?>" maxlength="11">
        <span class="number-suffix"></span>
      </span>
      <span class="counter-suffix"></span>
    </div>
    <div class="counter-topics"></div>
  </div>
  <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.6.0/jquery.min.js"></script>
  <script src="./static/constants/emotions.js"></script>
  <script src="./static/constants/secrets.js"></script>
  <script src="./static/script.js" count="<?= $count ?>" word="<?= $word ?>"></script>
</body>

</html>