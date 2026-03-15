import express from 'express';

var host = '0.0.0.0';
var porta = 3002;
var app = express();

var listaFornecedores = [];
app.use(express.urlencoded({ extended: true }));

app.get('/', (requisicao, resposta) => {
    resposta.write(`
        <html lang="pt-br">
            <head>
                <meta charset="UTF-8">
                <title>Menu do Sistema</title>
                <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
            </head>
            <body>
    `);

    resposta.write(`
        <nav class="navbar navbar-expand-lg bg-body-tertiary">
            <div class="container-fluid">
                <a class="navbar-brand" href="/">Menu</a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                        <li class="nav-item dropdown">
                            <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                                Cadastros
                            </a>
                            <ul class="dropdown-menu">
                                <li><a class="dropdown-item" href="/fornecedor">Cadastrar fornecedor</a></li>
                                <li><a class="dropdown-item" href="/listaFornecedores">Listar fornecedores</a></li>
                            </ul>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="/login">Login</a>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="/logout">Logout</a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    `);

    resposta.write(`
                <div class="container mt-5">
                    <div class="alert alert-primary">
                        <h3>Bem-vindo!</h3>
                        <p>Use o menu para acessar as funções do sistema.</p>
                    </div>
                </div>

                <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
            </body>
        </html>
    `);

    resposta.end();
});

app.get('/fornecedor', (requisicao, resposta) => {
    resposta.write(`
        <html lang="pt-br">
            <head>
                <meta charset="UTF-8">
                <title>Cadastro de Fornecedor</title>
                <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
            </head>
            <body>
                <div class="container mt-5">
                    <form method="POST" action="/fornecedor" class="row g-3 border p-4">
                        <legend><h3>Cadastro de Fornecedor</h3></legend>

                        <div class="col-md-6">
                            <label for="cnpj" class="form-label">CNPJ</label>
                            <input type="text" class="form-control" id="cnpj" name="cnpj">
                        </div>

                        <div class="col-md-6">
                            <label for="razaoSocial" class="form-label">Razão Social ou Nome do Fornecedor</label>
                            <input type="text" class="form-control" id="razaoSocial" name="razaoSocial">
                        </div>

                        <div class="col-md-6">
                            <label for="nomeFantasia" class="form-label">Nome Fantasia</label>
                            <input type="text" class="form-control" id="nomeFantasia" name="nomeFantasia">
                        </div>

                        <div class="col-md-6">
                            <label for="endereco" class="form-label">Endereço</label>
                            <input type="text" class="form-control" id="endereco" name="endereco">
                        </div>

                        <div class="col-md-6">
                            <label for="cidade" class="form-label">Cidade</label>
                            <input type="text" class="form-control" id="cidade" name="cidade">
                        </div>

                        <div class="col-md-2">
                            <label for="uf" class="form-label">UF</label>
                            <input type="text" class="form-control" id="uf" name="uf">
                        </div>

                        <div class="col-md-4">
                            <label for="cep" class="form-label">CEP</label>
                            <input type="text" class="form-control" id="cep" name="cep">
                        </div>

                        <div class="col-md-6">
                            <label for="email" class="form-label">E-mail</label>
                            <input type="text" class="form-control" id="email" name="email">
                        </div>

                        <div class="col-md-6">
                            <label for="telefone" class="form-label">Telefone</label>
                            <input type="text" class="form-control" id="telefone" name="telefone">
                        </div>

                        <div class="col-12">
                         <button type="submit" class="btn btn-success">Cadastrar</button>
                        </div>
                    </form>
                </div>

                <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
            </body>
        </html>
    `);
    resposta.end();
});

app.post('/fornecedor', (requisicao, resposta) => {
    var cnpj = requisicao.body.cnpj;
    var razaoSocial = requisicao.body.razaoSocial;
    var nomeFantasia = requisicao.body.nomeFantasia;
    var endereco = requisicao.body.endereco;
    var cidade = requisicao.body.cidade;
    var uf = requisicao.body.uf;
    var cep = requisicao.body.cep;
    var email = requisicao.body.email;
    var telefone = requisicao.body.telefone;

    if (!cnpj || !razaoSocial || !nomeFantasia || !endereco || !cidade || !uf || !cep || !email || !telefone) {

        resposta.write(`
            <html lang="pt-br">
                <head>
                    <meta charset="UTF-8">
                    <title>Cadastro de Fornecedor</title>
                    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
                </head>
                <body>
                    <div class="container mt-5">
                        <form method="POST" action="/fornecedor" class="row g-3 border p-4">
                            <legend><h3>Cadastro de Fornecedor</h3></legend>
        `);

        resposta.write(`
                            <div class="col-md-6">
                                <label for="cnpj" class="form-label">CNPJ</label>
                                <input type="text" class="form-control" id="cnpj" name="cnpj" value="${cnpj ? cnpj : ''}">
                                ${!cnpj ? '<div class="alert alert-warning mt-2">Por favor, informe o CNPJ.</div>' : ''}
                            </div>
        `);

        resposta.write(`
                            <div class="col-md-6">
                                <label for="razaoSocial" class="form-label">Razão Social ou Nome do Fornecedor</label>
                                <input type="text" class="form-control" id="razaoSocial" name="razaoSocial" value="${razaoSocial ? razaoSocial : ''}">
                                ${!razaoSocial ? '<div class="alert alert-warning mt-2">Por favor, informe a razão social.</div>' : ''}
                            </div>
        `);

        resposta.write(`
                            <div class="col-md-6">
                                <label for="nomeFantasia" class="form-label">Nome Fantasia</label>
                                <input type="text" class="form-control" id="nomeFantasia" name="nomeFantasia" value="${nomeFantasia ? nomeFantasia : ''}">
                                ${!nomeFantasia ? '<div class="alert alert-warning mt-2">Por favor, informe o nome fantasia.</div>' : ''}
                            </div>
        `);

        resposta.write(`
                            <div class="col-md-6">
                                <label for="endereco" class="form-label">Endereço</label>
                                <input type="text" class="form-control" id="endereco" name="endereco" value="${endereco ? endereco : ''}">
                                ${!endereco ? '<div class="alert alert-warning mt-2">Por favor, informe o endereço.</div>' : ''}
                            </div>
        `);

        resposta.write(`
                            <div class="col-md-6">
                                <label for="cidade" class="form-label">Cidade</label>
                                <input type="text" class="form-control" id="cidade" name="cidade" value="${cidade ? cidade : ''}">
                                ${!cidade ? '<div class="alert alert-warning mt-2">Por favor, informe a cidade.</div>' : ''}
                            </div>
        `);

        resposta.write(`
                            <div class="col-md-2">
                                <label for="uf" class="form-label">UF</label>
                                <input type="text" class="form-control" id="uf" name="uf" value="${uf ? uf : ''}">
                                ${!uf ? '<div class="alert alert-warning mt-2">Por favor, informe a UF.</div>' : ''}
                            </div>
        `);

        resposta.write(`
                            <div class="col-md-4">
                                <label for="cep" class="form-label">CEP</label>
                                <input type="text" class="form-control" id="cep" name="cep" value="${cep ? cep : ''}">
                                ${!cep ? '<div class="alert alert-warning mt-2">Por favor, informe o CEP.</div>' : ''}
                            </div>
        `);

        resposta.write(`
                            <div class="col-md-6">
                                <label for="email" class="form-label">E-mail</label>
                                <input type="text" class="form-control" id="email" name="email" value="${email ? email : ''}">
                                ${!email ? '<div class="alert alert-warning mt-2">Por favor, informe o e-mail.</div>' : ''}
                            </div>
        `);

        resposta.write(`
                            <div class="col-md-6">
                                <label for="telefone" class="form-label">Telefone</label>
                                <input type="text" class="form-control" id="telefone" name="telefone" value="${telefone ? telefone : ''}">
                                ${!telefone ? '<div class="alert alert-warning mt-2">Por favor, informe o telefone.</div>' : ''}
                            </div>
        `);

        resposta.write(`
                            <div class="col-12">
                            <button type="submit" class="btn btn-success">Cadastrar</button>
                            </div>
                        </form>
                    </div>

                    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
                </body>
            </html>
        `);

        resposta.end();

    } else {
        listaFornecedores.push({
            cnpj: cnpj,
            razaoSocial: razaoSocial,
            nomeFantasia: nomeFantasia,
            endereco: endereco,
            cidade: cidade,
            uf: uf,
            cep: cep,
            email: email,
            telefone: telefone
        });

        resposta.redirect('/listaFornecedores');
    }
});


app.get('/listaFornecedores', (requisicao, resposta) => {
    resposta.write(`
        <html lang="pt-br">
            <head>
                <meta charset="UTF-8">
                <title>Lista de Fornecedores</title>
                <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
            </head>
            <body>
                <div class="container mt-5">
                    <h3>Lista de Fornecedores Cadastrados</h3>
                    <table class="table table-striped table-hover">
                        <thead>
                            <tr>
                                <th>Id</th>
                                <th>CNPJ</th>
                                <th>Razão Social</th>
                                <th>Nome Fantasia</th>
                                <th>Cidade</th>
                                <th>UF</th>
                                <th>E-mail</th>
                                <th>Telefone</th>
                            </tr>
                        </thead>
                        <tbody>
    `);

    for (var i = 0; i < listaFornecedores.length; i++) {
        resposta.write(`
            <tr>
                <td>${i + 1}</td>
                <td>${listaFornecedores[i].cnpj}</td>
                <td>${listaFornecedores[i].razaoSocial}</td>
                <td>${listaFornecedores[i].nomeFantasia}</td>
                <td>${listaFornecedores[i].cidade}</td>
                <td>${listaFornecedores[i].uf}</td>
                <td>${listaFornecedores[i].email}</td>
                <td>${listaFornecedores[i].telefone}</td>
            </tr>
        `);
    }

    resposta.write(`
                        </tbody>
                    </table>
                    <a href="/fornecedor" class="btn btn-primary">Continuar cadastrando</a>
                </div>

                <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
            </body>
        </html>
    `);
    resposta.end();
});


app.get('/login', (requisicao, resposta) => {
    resposta.write(`
        <html lang="pt-br">
            <head>
                <meta charset="UTF-8">
                <title>Login</title>
                <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
            </head>
            <body>
                <div class="container mt-5">
                    <form method="POST" action="/login" class="border p-4">
                        <legend><h3>Tela de Login</h3></legend>

                        <div class="mb-3">
                            <label for="usuario" class="form-label">Usuário</label>
                            <input type="text" class="form-control" id="usuario" name="usuario" placeholder="exemplo@email.com">
                        </div>

                        <div class="mb-3">
                            <label for="senha" class="form-label">Senha</label>
                            <input type="password" class="form-control" id="senha" name="senha" placeholder="Digite sua senha">
                        </div>

                        <button type="submit" class="btn btn-success">Entrar</button>
                    </form>
                </div>

                <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
            </body>
        </html>
    `);
    resposta.end();
});

app.post('/login', (requisicao, resposta) => {
    var usuario = requisicao.body.usuario;
    var senha = requisicao.body.senha;

    resposta.write(`
        <html lang="pt-br">
            <head>
                <meta charset="UTF-8">
                <title>Resultado do Login</title>
                <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
            </head>
            <body>
                <div class="container mt-5">
    `);

    if (usuario && senha) {
        resposta.write(`
                    <div class="alert alert-success">
                        Login efetuado com sucesso!
                    </div>
                    <a href="/" class="btn btn-primary">Voltar ao menu</a>
        `);
    } else {
        resposta.write(`
                    <div class="alert alert-danger">
                        Falha no login! Preencha usuário e senha.
                    </div>
                    <a href="/login" class="btn btn-primary">Voltar ao login</a>
        `);
    }

    resposta.write(`
                </div>

                <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
            </body>
        </html>
    `);
    resposta.end();
});

app.get('/logout', (requisicao, resposta) => {
    resposta.write(`
        <html lang="pt-br">
            <head>
                <meta charset="UTF-8">
                <title>Logout</title>
                <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
            </head>
            <body>
                <div class="container mt-5">
                    <div class="alert alert-info">
                        Logout efetuado com sucesso!
                    </div>
                    <a href="/" class="btn btn-primary">Retornar ao menu</a>
                </div>

                <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
            </body>
        </html>
    `);
    resposta.end();
});

app.listen(porta, host, () => {
    console.log(`Servidor rodando em http://${host}:${porta}`);
});