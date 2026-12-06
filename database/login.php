<?php 
header('content-Type: application/json');

    $emailDigitado = trim($_POST['email'] ?? '');
    $emailMinusculo = strtolower($emailDigitado);
    $senhaDigitada = $_POST['senha'] ?? '';

require_once "conexao.php";


    if(empty($emailMinusculo) || empty($senhaDigitada)){
        http_response_code(400);
        echo json_encode(["ok" => false]);
        exit;
    }

    try {
        $stmt = $pdo->prepare(
            "SELECT id,nome,senha FROM cadastros WHERE email = :email"
        );                                      
        $stmt->execute([
            ':email'   => $emailMinusculo,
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
