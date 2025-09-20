import { MdEmail } from "react-icons/md";
import { Input } from "../../components/Input";
import { useForm } from "react-hook-form";
import { Button } from "../../components/Button";
import { Link, useNavigate,  } from "react-router-dom";
import { Column, Container, LoginLink, Row, TextCadastro, Title, TitleCadastro, Wrapper } from "./styles";
import { Header } from "../../components/Header";
import { api } from "../../services/api";

const Cadastro = () => {

    const navigate = useNavigate()
    

    const {control, handleSubmit, formState: { errors }} = useForm({
        mode: 'onChange'
    });

    const onSubmit = async (formData) => {
        try{
            const {data} = await api.get(`/users?email=${formData.email}`);
            
            if(data.length && data[0].id){
                alert('Já existe usuário com este e-mail cadastrado')
                return;
            }
            navigate('/feed');
        }catch(e){
            console.error(e)
        }
    };

    console.log('errors', errors);

    return (
        <>
            <Header />
            <Container>
                <Column style={{alignSelf: 'baseline'}}>
                    <Title>
                        A plataforma para você aprender com experts, dominar as principais tecnologias e entrar mais rápido nas empresas mais desejadas.
                    </Title>
                </Column>
                <Column>
                    <Wrapper>
                        <TitleCadastro>Comece agora grátis</TitleCadastro>
                        <TextCadastro>Crie sua conta e make the change._</TextCadastro>
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <Input
                                placeholder="Nome"
                                leftIcon={<MdEmail />}
                                name="nome"
                                control={control}
                            />
                            {errors.nome && <span>Nome é obrigatório</span>}
                            <Input
                                placeholder="E-mail"
                                leftIcon={<MdEmail />}
                                name="email"
                                control={control}
                            />
                            {errors.email && <span>Email é obrigatório</span>}
                            <Input
                                placeholder="Senha"
                                leftIcon={<MdEmail />}
                                name="senha"
                                type="password"
                                control={control}
                            />
                            {errors.senha && <span>Senha é obrigatório</span>}
                            <Button title="Criar minha conta" variant="secondary" type="submit" />
                        </form >
                        <Row>
                            <TextCadastro>
                                <p>Ao clicar em "criar minha conta grátis", declaro que aceito as Políticas de Privacidade e os Termos de Uso da DIO.</p>
                                <p>Já tenho conta <Link to="/login"><LoginLink>Fazer Login</LoginLink></Link></p>
                            </TextCadastro>
                        </Row>
                    </Wrapper>
                </Column>
            </Container>
        </>
    )
}

export default Cadastro;