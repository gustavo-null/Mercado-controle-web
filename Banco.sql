CREATE DATABASE IF NOT EXISTS mercado;
USE mercado;


CREATE TABLE IF NOT EXISTS categoria (
    id_categoria INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(50),
    descricao VARCHAR(200)
);

CREATE TABLE IF NOT EXISTS cliente (
    id_cliente INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100),
    cpf VARCHAR(14),
    telefone VARCHAR(20),
    email VARCHAR(100),
    endereco VARCHAR(150)
);

CREATE TABLE IF NOT EXISTS usuario (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100),
    login VARCHAR(50),
    senha VARCHAR(255),
    perfil VARCHAR(30)
);

CREATE TABLE IF NOT EXISTS produto (
    id_produto INT AUTO_INCREMENT PRIMARY KEY,
    codigo VARCHAR(30),
    nome VARCHAR(100),
    quantidade INT,
    estoque_minimo INT,
    preco DECIMAL(10,2),
    validade DATE,
    id_categoria INT,
    FOREIGN KEY (id_categoria)
        REFERENCES categoria(id_categoria)
);

CREATE TABLE IF NOT EXISTS venda (
    id_venda INT AUTO_INCREMENT PRIMARY KEY,
    data_venda DATETIME,
    valor_total DECIMAL(10,2),
    id_cliente INT,
    id_usuario INT,
    FOREIGN KEY (id_cliente)
        REFERENCES cliente(id_cliente),
    FOREIGN KEY (id_usuario)
        REFERENCES usuario(id_usuario)
);

CREATE TABLE IF NOT EXISTS item_venda (
    id_item INT AUTO_INCREMENT PRIMARY KEY,
    id_venda INT,
    id_produto INT,
    quantidade INT,
    preco_unitario DECIMAL(10,2),
    subtotal DECIMAL(10,2),
    FOREIGN KEY (id_venda)
        REFERENCES venda(id_venda),
    FOREIGN KEY (id_produto)
        REFERENCES produto(id_produto)
);

CREATE TABLE IF NOT EXISTS movimentacao_estoque (
    id_movimentacao INT AUTO_INCREMENT PRIMARY KEY,
    id_produto INT,
    id_usuario INT,
    tipo VARCHAR(10),
    quantidade INT,
    data_movimentacao DATETIME,
    observacao VARCHAR(200),
    FOREIGN KEY (id_produto)
        REFERENCES produto(id_produto),
    FOREIGN KEY (id_usuario)
        REFERENCES usuario(id_usuario)
);



-- Categorias
INSERT INTO categoria (nome, descricao) VALUES
('Bebidas', 'Refrigerantes, sucos e aguas'),
('Alimentos', 'Arroz, feijao, massas e outros'),
('Limpeza', 'Produtos de limpeza domestica'),
('Higiene', 'Produtos de higiene pessoal'),
('Laticinios', 'Leites, queijos e iogurtes');

-- Clientes
INSERT INTO cliente (nome, cpf, telefone, email, endereco) VALUES
('Joao Silva', '111.111.111-11', '88999990001', 'joao@email.com', 'Rua A'),
('Maria Santos', '222.222.222-22', '88999990002', 'maria@email.com', 'Rua B'),
('Pedro Souza', '333.333.333-33', '88999990003', 'pedro@email.com', 'Rua C'),
('Ana Oliveira', '444.444.444-44', '88999990004', 'ana@email.com', 'Rua D'),
('Carlos Lima', '555.555.555-55', '88999990005', 'carlos@email.com', 'Rua E');

-- Usuarios
INSERT INTO usuario (nome, login, senha, perfil) VALUES
('Joao Silva', 'joao', '123456', 'Administrador'),
('Maria Santos', 'maria', '123456', 'Funcionario'),
('Pedro Souza', 'pedro', '123456', 'Funcionario'),
('Ana Oliveira', 'ana', '123456', 'Funcionario'),
('Carlos Lima', 'carlos', '123456', 'Administrador');

-- Produtos
INSERT INTO produto
(codigo, nome, quantidade, estoque_minimo, preco, validade, id_categoria)
VALUES
('P001', 'Coca Cola 2L', 20, 5, 10.00, '2027-05-10', 1),
('P002', 'Agua Mineral 1L', 30, 10, 3.00, '2027-08-15', 1),
('P003', 'Arroz 1kg', 25, 5, 7.50, '2027-12-20', 2),
('P004', 'Feijao 1kg', 15, 5, 8.00, '2027-11-10', 2),
('P005', 'Macarrao 500g', 40, 10, 4.50, '2027-09-20', 2),
('P006', 'Detergente', 18, 5, 2.50, '2028-01-10', 3),
('P007', 'Sabao em po', 12, 5, 9.00, '2027-10-15', 3),
('P008', 'Shampoo', 22, 5, 12.00, '2028-03-20', 4),
('P009', 'Leite integral', 10, 5, 6.00, '2026-12-20', 5),
('P010', 'Queijo mussarela', 8, 3, 15.00, '2026-12-05', 5);

-- Vendas
INSERT INTO venda
(data_venda, valor_total, id_cliente, id_usuario)
VALUES
('2026-11-01 10:30:00', 35.00, 1, 1),
('2026-11-01 11:15:00', 50.00, 2, 2),
('2026-11-02 09:20:00', 22.50, 3, 3),
('2026-11-02 14:40:00', 80.00, 4, 4),
('2026-11-03 16:10:00', 45.00, NULL, 5);

-- Itens das vendas
INSERT INTO item_venda
(id_venda, id_produto, quantidade, preco_unitario, subtotal)
VALUES
(1, 1, 2, 10.00, 20.00),
(1, 2, 5, 3.00, 15.00),
(2, 3, 4, 7.50, 30.00),
(2, 4, 2, 8.00, 16.00),
(2, 5, 1, 4.00, 4.00),
(3, 6, 5, 2.50, 12.50),
(3, 7, 1, 9.00, 9.00),
(4, 8, 4, 12.00, 48.00),
(4, 9, 2, 6.00, 12.00),
(4, 10, 1, 20.00, 20.00),
(5, 1, 3, 10.00, 30.00),
(5, 5, 2, 7.50, 15.00);

-- Movimentacoes de estoque
INSERT INTO movimentacao_estoque
(id_produto, id_usuario, tipo, quantidade, data_movimentacao, observacao)
VALUES
(1, 1, 'ENTRADA', 20, '2026-11-01 08:00:00', 'Reposicao de Coca Cola'),
(2, 2, 'SAIDA', 5, '2026-11-01 09:00:00', 'Venda de agua'),
(3, 1, 'ENTRADA', 30, '2026-11-02 08:30:00', 'Reposicao de arroz'),
(4, 3, 'SAIDA', 3, '2026-11-02 10:00:00', 'Venda de feijao'),
(5, 2, 'ENTRADA', 15, '2026-11-03 11:00:00', 'Reposicao de macarrao'),
(6, 4, 'SAIDA', 4, '2026-11-03 14:00:00', 'Venda de detergente'),
(7, 5, 'ENTRADA', 10, '2026-11-04 08:00:00', 'Reposicao de sabao'),
(8, 1, 'SAIDA', 2, '2026-11-04 15:00:00', 'Venda de shampoo'),
(9, 3, 'ENTRADA', 20, '2026-11-05 09:00:00', 'Reposicao de leite'),
(10, 2, 'SAIDA', 1, '2026-11-05 16:00:00', 'Venda de queijo');



SHOW TABLES;

SELECT * FROM categoria;
SELECT * FROM cliente;
SELECT * FROM usuario;
SELECT * FROM produto;
SELECT * FROM venda;
SELECT * FROM item_venda;
SELECT * FROM movimentacao_estoque;

