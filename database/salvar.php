<?php
header('Content-Type: application/json');
function falha($codigo){
        http_response_code(400);
        echo json_encode(["ok" => false, "erro" => $codigo]);
        exit;
    }

    if($_SERVER['REQUEST_METHOD'] !== 'POST') {
        http_response_code(405);
        echo json_encode(["ok" => false, "erro" => "metodo_invalido"]);
        exit;
    }

    $nome = trim($_POST['nome'] ?? '');
    $sobrenome = trim($_POST['sobrenome'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $emailMinusculo = strtolower($email);
    $telefone = preg_replace('/\D/', '',$_POST['telefone'] ?? '');
    $psw = $_POST['senha'] ?? '';
    

    if( $nome === '' || mb_strlen($nome) > 50)      {falha("nome_invalido"); }
    if( $sobrenome === '' || mb_strlen($sobrenome) > 50) {falha("sobrenome_invalido"); }
    if( !filter_var($emailMinusculo, FILTER_VALIDATE_EMAIL)) {falha("email_invalido"); }
    if(!preg_match('/^\d{10,11}$/', $telefone))      {falha("telefone_invalido");}
    if(strlen($psw) < 8) {falha("senha_invalido");}

    $embaralhado = password_hash($psw, PASSWORD_DEFAULT);

require_once "conexao.php"; 


    try {
        $stmt = $pdo->prepare(
            "INSERT INTO cadastros (nome, sobrenome, email, telefone, senha) VALUES (:nome,:sobrenome, :email, :telefone, :embaralhado)"
        );                                      
        $stmt->execute([
            ':nome' => $nome,              
            ':sobrenome' => $sobrenome,
            ':email'   => $emailMinusculo,
            ':telefone' => $telefone,
            ':embaralhado' => $embaralhado
        ]);
        echo json_encode(["ok" => true]);
    } catch (PDOException $e) {
        echo json_encode(["ok" => false]);
    }
