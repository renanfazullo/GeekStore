
drop database if exists db_geekstore;
create database db_geekstore;
use db_geekstore;

create table produtos(
    id int not null auto_increment primary key,
    nome varchar(100) not null,
    categoria varchar(50) not null,
    descricao text not null,
    marca varchar(100) not null,
    preco decimal(10,2) not null,
    quantidade int not null,
    imagem_url text not null,
    data_lancamento date,
    condicao varchar(10) not null,
    destaque boolean default false,
    data_cadastro timestamp default current_timestamp
);

insert into produtos(nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque)
values('Action Figure Goku', 'Action Figures', 'Figura colecionável do Goku.', 'Dragon Ball', 189.90, 8, 'https://placehold.co/600x600?text=Goku', null, 'Novo', true);

insert into produtos(nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque)
values('Figura Homem-Aranha', 'Action Figures', 'Figura colecionável do Homem-Aranha.', 'Marvel', 159.90, 12, 'https://placehold.co/600x600?text=Homem-Aranha', null, 'Novo', true);

insert into produtos(nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque)
values('Pelucia Pikachu', 'Pelucias', 'Pelucia do personagem Pikachu.', 'Pokemon', 89.90, 15, 'https://placehold.co/600x600?text=Pikachu', null, 'Novo', true);

insert into produtos(nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque)
values('Luminaria Minecraft', 'Decoracao', 'Luminaria inspirada no universo Minecraft.', 'Minecraft', 119.90, 6, 'https://placehold.co/600x600?text=Minecraft', null, 'Novo', false);

insert into produtos(nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque)
values('Caneca Hogwarts', 'Acessorios', 'Caneca tematica da escola de Hogwarts.', 'Harry Potter', 59.90, 20, 'https://placehold.co/600x600?text=Hogwarts', null, 'Novo', false);

select * from produtos;
