const prompt = require('prompt-sync')();
const mongoose = require('./conexao');

//criação de coleções

const usuarioSchema = new mongoose.Schema({
    cpf: { type: String, required: true, unique: true },
    nome: String,
    data_nascimento: String,
    email: [String],
    telefone: [String],
    login: String,
    senha: String
});
const UsuarioModel = mongoose.model('Usuario', usuarioSchema);

const estudanteSchema = new mongoose.Schema({
    mat_estudante: { type: String, required: true, unique: true },
    cpf: String, 
    mc: Number,
    ano_ingresso: Number
});
const EstudanteModel = mongoose.model('Estudante', estudanteSchema);

const cursoSchema = new mongoose.Schema({
    nome: String,
    grau: String,
    turno: String,
    campus: String,
    nivel: String
});
const CursoModel = mongoose.model('Curso', cursoSchema);

const vinculoSchema = new mongoose.Schema({
    mat_estudante: String,
    curso: String,
    data_entrada: String,
    status: String,
    data_saida: String
});
const VinculoModel = mongoose.model('Vinculo', vinculoSchema);


//crud

class Usuario {
    async cadastrarUsuario(cpf, nome, data_nascimento, email, telefone, login, senha) {
        try {
            const novoUsuario = new UsuarioModel({
                cpf, nome, data_nascimento, email: [email], telefone: [telefone], login, senha
            });
            await novoUsuario.save();
            console.log("\nUsuário cadastrado com sucesso.");
        } catch (erro) {
            console.log("\nErro ao cadastrar usuário (verifique se o CPF já existe).");
        }
    }

    async listarUsuario() {
        const usuarios = await UsuarioModel.find();
        if (usuarios.length === 0) {
            console.log("Sem usuários cadastrados.");
        } else {
            console.log(usuarios);
        }
    }

    async existe(cpf) {
        const usuario = await UsuarioModel.findOne({ cpf: cpf });
        return usuario !== null;
    }

    async atualizarUsuario(cpf, nome, data_nascimento, email, telefone, login, senha) {
        const resultado = await UsuarioModel.updateOne(
            { cpf: cpf },
            { $set: { nome, data_nascimento, email: [email], telefone: [telefone], login, senha } }
        );
        if (resultado.matchedCount > 0) {
            console.log("Usuário atualizado com sucesso.");
        } else {
            console.log("Usuário não existe.");
        }
    }

    async deletaUsuario(cpf) {
        const resultado = await UsuarioModel.deleteOne({ cpf: cpf });
        if (resultado.deletedCount > 0) {
            console.log("Usuário deletado com sucesso.");
        } else {
            console.log("Usuário não encontrado.");
        }
    }
}

class Estudante {
    async cadastrarEstudante(mat_estudante, cpf, mc, ano_ingresso) {
        try {
            const novoEstudante = new EstudanteModel({ mat_estudante, cpf, mc, ano_ingresso });
            await novoEstudante.save();
            console.log("Estudante cadastrado com sucesso.");
        } catch (erro) {
            console.log("\nErro ao cadastrar estudante (verifique se a matrícula já existe).");
        }
    }

    async listarEstudante() {
        const estudantes = await EstudanteModel.find();
        if (estudantes.length === 0) {
            console.log("Sem estudantes cadastrados.");
        } else {
            console.log(estudantes);
        }
    }

    async atualizarEstudante(mat_estudante, mc, ano_ingresso) {
        const resultado = await EstudanteModel.updateOne(
            { mat_estudante: mat_estudante },
            { $set: { mc, ano_ingresso } }
        );
        if (resultado.matchedCount > 0) {
            console.log("Estudante atualizado com sucesso.");
        } else {
            console.log("Estudante não localizado.");
        }
    }

    async deletaEstudante(mat_estudante) {
        const resultado = await EstudanteModel.deleteOne({ mat_estudante: mat_estudante });
        if (resultado.deletedCount > 0) {
            console.log("Estudante excluído com sucesso.");
        } else {
            console.log("Estudante não localizado.");
        }
    }
}

class Curso {
    async cadastrarCurso(nome, grau, turno, campus, nivel) {
        try {
            const novoCurso = new CursoModel({ nome, grau, turno, campus, nivel });
            await novoCurso.save();
            console.log("Curso cadastrado com sucesso.");
        } catch (erro) {
            console.log("Erro ao cadastrar curso.");
        }
    }

    async listarCurso() {
        const cursos = await CursoModel.find();
        if (cursos.length === 0) {
            console.log("Sem cursos cadastrados.");
        } else {
            console.log(cursos);
            console.log("\n* DICA: No MongoDB, o ID é o campo '_id'. Use ele para atualizar ou deletar.");
        }
    }

    async atualizarCurso(idcurso, nome, grau, turno, campus, nivel) {
        try {
            const resultado = await CursoModel.updateOne(
                { _id: idcurso },
                { $set: { nome, grau, turno, campus, nivel } }
            );
            if (resultado.matchedCount > 0) {
                console.log("Curso atualizado com sucesso.");
            } else {
                console.log("Curso não localizado.");
            }
        } catch (erro) {
            console.log("Erro: ID de curso inválido.");
        }
    }

    async deletaCurso(idcurso) {
        try {
            const resultado = await CursoModel.deleteOne({ _id: idcurso });
            if (resultado.deletedCount > 0) {
                console.log("Curso deletado com sucesso.");
            } else {
                console.log("Curso não localizado.");
            }
        } catch (erro) {
            console.log("Erro: ID de curso inválido.");
        }
    }
}

class vinculo {
    async cadastrarVinculo(mat_estudante, curso, data_entrada, status, data_saida) {
        try {
            const novoVinculo = new VinculoModel({ mat_estudante, curso, data_entrada, status, data_saida });
            await novoVinculo.save();
            console.log("Novo vinculo cadastrado.");
        } catch (erro) {
            console.log("Erro ao cadastrar vínculo.");
        }
    }

    async listarVinculo() {
        const vinculos = await VinculoModel.find();
        if (vinculos.length === 0) {
            console.log("Sem vinculo cadastrados.");
        } else {
            console.log(vinculos);
            console.log("\n* DICA: No MongoDB, o ID é o campo '_id'. Use ele para atualizar ou deletar.");
        }
    }

    async atualizarVinculo(idVinculo, mat_estudante, curso, data_entrada, status, data_saida) {
        try {
            const resultado = await VinculoModel.updateOne(
                { _id: idVinculo },
                { $set: { mat_estudante, curso, data_entrada, status, data_saida } }
            );
            if (resultado.matchedCount > 0) {
                console.log("Vinculo atualizado com sucesso.");
            } else {
                console.log("Vinculo não localizado.");
            }
        } catch (erro) {
            console.log("Erro: ID de vínculo inválido.");
        }
    }

    async deletaVinculo(idVinculo) {
        try {
            const resultado = await VinculoModel.deleteOne({ _id: idVinculo });
            if (resultado.deletedCount > 0) {
                console.log("Vinculo deletado com sucesso.");
            } else {
                console.log("Vinculo não localizado.");
            }
        } catch (erro) {
            console.log("Erro: ID de vínculo inválido.");
        }
    }
}


//menus

class InterfaceTabela {
    limpar() {
        console.clear();
    }

    pausar() {
        prompt("Pressione ENTER para continuar......");
        this.limpar();
    }

    menutabela() {
        console.log("\n=== SELEÇÃO DE COLEÇÕES (TABELAS) ===\n");
        console.log("1 - Coleção Usuário");
        console.log("2 - Coleção Estudante");
        console.log("3 - Coleção Curso");
        console.log("4 - Coleção Vinculo");
        console.log("0 - Sair do Programa");
    }

    menuOperacoes(nomeTabela) {
        console.log(`\n--- Menu Operações: ${nomeTabela} ---\n`);
        console.log("1 - Cadastrar");
        console.log("2 - Listar Todos");
        console.log("3 - Atualizar");
        console.log("4 - Deletar");
        console.log("0 - Voltar");
    }
}

const Ousuario = new Usuario();
const Oestudante = new Estudante();
const Ocurso = new Curso();
const Ovinculo = new vinculo();
const tface = new InterfaceTabela();

async function iniciar() {
    let tabela = -1;

    while (tabela !== 0) {
        tface.menutabela();
        tabela = parseInt(prompt("Escolha uma coleção: "));
        tface.limpar();

        if (tabela === 1) {
            let opcao = -1;
            tface.limpar();

            while (opcao !== 0) {
                tface.menuOperacoes("Usuário");
                opcao = parseInt(prompt("Escolha uma opção: "));

                switch (opcao) {
                    case 1: {
                        console.log("\n[Novo Usuário]");
                        const cpf = prompt("CPF usuário: ");
                        const nome = prompt("Nome: ");
                        const dataNasci = prompt("Data de nascimento (DD-MM-AAAA): ");
                        const email = prompt("Email: ");
                        const telefone = prompt("Telefone: ");
                        const login = prompt("Login: ");
                        const senha = prompt("Senha: ");
                        await Ousuario.cadastrarUsuario(cpf, nome, dataNasci, email, telefone, login, senha);
                        tface.pausar();
                        break;
                    }
                    case 2: {
                        console.log("\n[Listar todos os usuários]");
                        await Ousuario.listarUsuario();
                        tface.pausar();
                        break;
                    }
                    case 3: {
                        console.log("\n[Atualizar Usuário]");
                        await Ousuario.listarUsuario();
                        const cpf_usuario = prompt("CPF do usuário que deseja atualizar: ");
                        const novoNome = prompt("Novo nome: ");
                        const novoDataNasci = prompt("Nova data de nascimento (DD-MM-AAAA): ");
                        const novoEmail = prompt("Novo email: ");
                        const novoTelefone = prompt("Novo telefone: ");
                        const novoLogin = prompt("Novo login: ");
                        const novaSenha = prompt("Nova senha: ");
                        await Ousuario.atualizarUsuario(cpf_usuario, novoNome, novoDataNasci, novoEmail, novoTelefone, novoLogin, novaSenha);
                        tface.pausar();
                        break;
                    }
                    case 4: {
                        console.log("\n[Deletar Usuário]");
                        await Ousuario.listarUsuario();
                        const cpf_remover = prompt("CPF do usuário para remover: ");
                        await Ousuario.deletaUsuario(cpf_remover);
                        tface.pausar();
                        break;
                    }
                }
            }
        } else if (tabela === 2) {
            let opcao = -1;
            tface.limpar();

            while (opcao !== 0) {
                tface.menuOperacoes("Estudante");
                opcao = parseInt(prompt("Escolha uma opção: "));

                switch (opcao) {
                    case 1: {
                        console.log("\n[Novo Estudante]");
                        const cpf = prompt("CPF do estudante (Já deve estar cadastrado como usuário): ");
                        
                        const usuarioExiste = await Ousuario.existe(cpf);
                        if (!usuarioExiste) {
                            console.log("Esse CPF não corresponde a nenhum usuário cadastrado. Cadastre o usuário primeiro!");
                            tface.pausar();
                            break;
                        }

                        const matricula = prompt("Matrícula do estudante: ");
                        const mc = prompt("MC do estudante: ");
                        const ingresso = prompt("Ano de ingresso: ");
                        await Oestudante.cadastrarEstudante(matricula, cpf, mc, ingresso);
                        tface.pausar();
                        break;
                    }
                    case 2: {
                        console.log("\n[Listar todos os estudantes]");
                        await Oestudante.listarEstudante();
                        tface.pausar();
                        break;
                    }
                    case 3: {
                        console.log("\n[Atualizar Estudante]");
                        await Oestudante.listarEstudante();
                        const matricula_alt = prompt("Matrícula do estudante: ");
                        const novomc = prompt("Novo MC do estudante: ");
                        const novoIngresso = prompt("Novo Ano de Ingresso: ");
                        await Oestudante.atualizarEstudante(matricula_alt, novomc, novoIngresso);
                        tface.pausar();
                        break;
                    }
                    case 4: {
                        console.log("\n[Deletar Estudante]");
                        await Oestudante.listarEstudante();
                        const matricula_remover = prompt("Matrícula do estudante para remover: ");
                        await Oestudante.deletaEstudante(matricula_remover);
                        tface.pausar();
                        break;
                    }
                }
            }
        } else if (tabela === 3) {
            let opcao = -1;
            tface.limpar();

            while (opcao !== 0) {
                tface.menuOperacoes("Curso");
                opcao = parseInt(prompt("Escolha uma opção: "));

                switch (opcao) {
                    case 1: {
                        console.log("\n[Novo curso]");
                        const nome = prompt("Nome: ");
                        const grau = prompt("Grau do curso: ");
                        const turno = prompt("Turno: ");
                        const campus = prompt("Campus: ");
                        const nivel = prompt("Nível: ");
                        await Ocurso.cadastrarCurso(nome, grau, turno, campus, nivel);
                        tface.pausar();
                        break;
                    }
                    case 2: { 
                        console.log("\n[Listar todos os cursos]");
                        await Ocurso.listarCurso();
                        tface.pausar();
                        break;
                    }
                    case 3: {
                        console.log("\n[Atualizar curso]");
                        await Ocurso.listarCurso();
                        const id_curso = prompt("ID (_id) do curso que deseja atualizar: ");
                        const novoNome = prompt("Novo nome: ");
                        const novoGrau = prompt("Novo grau do curso: ");
                        const novoTurno = prompt("Novo turno: ");
                        const novoCampus = prompt("Novo campus: ");
                        const novoNivel = prompt("Novo nível do curso: ");
                        await Ocurso.atualizarCurso(id_curso, novoNome, novoGrau, novoTurno, novoCampus, novoNivel);
                        tface.pausar();
                        break;
                    }
                    case 4: { 
                        console.log("\n[Deletar curso]");
                        await Ocurso.listarCurso();
                        const idCurso = prompt("ID (_id) do curso para remover: ");
                        await Ocurso.deletaCurso(idCurso);
                        tface.pausar();
                        break;
                    }
                }
            }
        } else if (tabela === 4) {
            let opcao = -1;
            tface.limpar();

            while (opcao !== 0) {
                tface.menuOperacoes("Vinculo");
                opcao = parseInt(prompt("Escolha uma opção: "));

                switch (opcao) {
                    case 1: {
                        console.log("\n[Novo vinculo]");
                        const matricula = prompt("Matricula: ");
                        const curso = prompt("Curso: ");
                        const dataEntrada = prompt("Data de entrada: ");
                        const status = prompt("Status: ");
                        const dataSaida = prompt("Data de saida: ");
                        await Ovinculo.cadastrarVinculo(matricula, curso, dataEntrada, status, dataSaida);
                        tface.pausar();
                        break;
                    }
                    case 2: { 
                        console.log("\n[Listar todos os vinculos]");
                        await Ovinculo.listarVinculo();
                        tface.pausar();
                        break;
                    }    
                    case 3: {
                        console.log("\n[Atualizar vinculo]");
                        await Ovinculo.listarVinculo();
                        const id_vinculo = prompt("ID (_id) do vinculo que deseja atualizar: ");
                        const novaMatricula = prompt("Nova matricula: ");
                        const novoCurso = prompt("Novo curso: ");
                        const novaDataEntrada = prompt("Nova data de entrada: ");
                        const novoStatus = prompt("Novo status: ");
                        const novaDataSaiada = prompt("Nova data de saida: ");
                        await Ovinculo.atualizarVinculo(id_vinculo, novaMatricula, novoCurso, novaDataEntrada, novoStatus, novaDataSaiada);
                        tface.pausar();
                        break;
                    }
                    case 4: {
                        console.log("\n[Deletar vinculo]");
                        await Ovinculo.listarVinculo();
                        const idVinculo = prompt("ID (_id) do vinculo para remover: ");
                        await Ovinculo.deletaVinculo(idVinculo);
                        tface.pausar();
                        break;
                    }
                }
            }
        }
    }

    console.log("Encerrando conexão com o banco...");
    await mongoose.connection.close();
    console.log("Programa finalizado.");
}

iniciar();