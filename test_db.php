<?php
$host = '82.197.82.132';
$db   = 'u311745467_ges_academica';
$user = 'u311745467_ges_academica';
$pass = 'HOst123*';
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);
    echo "Conexión exitosa a la base de datos remota!";
} catch (\PDOException $e) {
    echo "Error de conexión: " . $e->getMessage();
}
