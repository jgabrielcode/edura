<?php
$dsn = "pgsql:host=COLOQUE O HOST;port=PORTA;dbname=NOME DO BANCO";

$usuario = "COLOQUE O USUARIO AQUI";
$senha   = "COLOQUE A SENHA AQUI";


try {
    $pdo = new PDO($dsn, $usuario, $senha);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    echo "Conectado!";
} catch (PDOException $e) {
    echo $e->getMessage();
}
