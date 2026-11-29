<?php
header('Content-Type: application/json');
require_once "conexao.php"; 
        
$nome = $_POST['nome'];               
$sobrenome = $_POST['sobrenome'];
$email   = $_POST['email'];
$telefone = $_POST['telefone'];
$psw = $_POST['senha'];
$embaralhado = password_hash($psw, PASSWORD_DEFAULT);

try {
    $stmt = $pdo->prepare(
        "INSERT INTO cadastros (nome, sobrenome, email, telefone, senha) VALUES (:nome,:sobrenome, :email, :telefone, :embaralhado)"
    );                                      
    $stmt->execute([
        ':nome' => $nome,              
        ':sobrenome' => $sobrenome,
        ':email'   => $email,
        ':telefone' => $telefone,
        ':embaralhado' => $embaralhado
    ]);
    echo json_encode(["ok" => true]);
} catch (PDOException $e) {
    echo json_encode(["ok" => false]);
}