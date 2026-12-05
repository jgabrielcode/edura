<?php 
header('content-Type: application/json');
require_once "conexao.php";

$emailDigitado = $_POST['email'] ?? '';
$senhaDigitada = $_POST['senha'] ?? '';

    if(empty($emailDigitado) || empty($senhaDigitada)){
        http_response_code(400);
        echo json_encode(["ok" => false]);
        exit;
    }

    try {
        $stmt = $pdo->prepare(
            "SELECT id,nome,senha FROM cadastros WHERE email = :email"
        );                                      
        $stmt->execute([
            ':email'   => $emailDigitado,
        ]);

        $usuario = $stmt->fetch(PDO::FETCH_ASSOC);

        if(!$usuario || !password_verify($senhaDigitada, $usuario['senha'])){
            http_response_code(401);
            echo json_encode(["ok" => false]);
            exit;
        }

    echo json_encode(["ok" => true]);

    } catch (PDOException $e) {
        error_log("Erro de conexão" . $e->getMessage());
        http_response_code(500);
        echo json_encode(["ok" => false]);
        exit;
    }