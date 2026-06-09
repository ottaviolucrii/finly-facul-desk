import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

// Interface de domínio da sua aplicação 
interface IRegister {
  nomeCompleto: string;
  email: string;
  senha: string;
  confirmarSenha: string;
}

// Esquema de Validação declarativa com Yup
const schema = yup.object({
  nomeCompleto: yup
    .string()
    .required('Nome completo é obrigatório')
    .test('nome-sobrenome', 'Insira nome e sobrenome', (value) => {
      return value ? value.trim().split(' ').length >= 2 : false;
    }),
  email: yup
    .string()
    .email('Formato de e-mail inválido')
    .required('E-mail é obrigatório'),
  senha: yup
    .string()
    .min(6, 'A senha deve ter no mínimo 6 caracteres')
    .required('A senha é obrigatória'),
  confirmarSenha: yup
    .string()
    .oneOf([yup.ref('senha')], 'As senhas não coincidem')
    .required('Confirmação de senha é obrigatória'),
}).required();

function Register() {
  //  Configuração do React Hook Form integrado ao Yup
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<IRegister>({
    resolver: yupResolver(schema)
  });

  // Função chamada após a validação com onSubmit 
  const onSubmit = (data: IRegister) => {
    console.log('Cadastro enviado com sucesso para o Finly:', data);
    alert(`Conta criada para: ${data.nomeCompleto}\nE-mail: ${data.email}`);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Criar Conta - Finly</h2>
        <p style={styles.subtitle}>Gerencie suas finanças pessoais e B2B</p>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div style={styles.inputGroup}>
            <label htmlFor="nomeCompleto" style={styles.label}>Nome Completo:</label>
            <input 
              id="nomeCompleto" 
              placeholder="Digite seu nome e sobrenome"
              {...register("nomeCompleto")} 
              style={{ ...styles.input, borderColor: errors.nomeCompleto ? 'red' : '#d1d5db' }}
            />
            {errors.nomeCompleto && <div style={styles.errorText}>{errors.nomeCompleto.message}</div>}
          </div>

          <div style={styles.inputGroup}>
            <label htmlFor="email" style={styles.label}>E-mail:</label>
            <input 
              id="email" 
              type="email"
              placeholder="seuemail@exemplo.com"
              {...register("email")} 
              style={{ ...styles.input, borderColor: errors.email ? 'red' : '#d1d5db' }}
            />
            {errors.email && <div style={styles.errorText}>{errors.email.message}</div>}
          </div>

          <div style={styles.inputGroup}>
            <label htmlFor="senha" style={styles.label}>Senha:</label>
            <input 
              type="password" 
              id="senha" 
              placeholder="No mínimo 6 caracteres"
              {...register("senha")} 
              style={{ ...styles.input, borderColor: errors.senha ? 'red' : '#d1d5db' }}
            />
            {errors.senha && <div style={styles.errorText}>{errors.senha.message}</div>}
          </div>

          <div style={styles.inputGroup}>
            <label htmlFor="confirmarSenha" style={styles.label}>Confirmar Senha:</label>
            <input 
              type="password" 
              id="confirmarSenha" 
              placeholder="Repita a senha digitada acima"
              {...register("confirmarSenha")} 
              style={{ ...styles.input, borderColor: errors.confirmarSenha ? 'red' : '#d1d5db' }}
            />
            {errors.confirmarSenha && <div style={styles.errorText}>{errors.confirmarSenha.message}</div>}
          </div>

          <button type="submit" style={styles.button}>Registrar</button>
        </form>
      </div>
    </div>
  );
}

// Estilização inline simples e bonita
const styles: { [key: string]: React.CSSProperties } = {
  container: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#f3f4f6', fontFamily: 'Arial, sans-serif' },
  card: { backgroundColor: '#ffffff', padding: '2.5rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', width: '100%', maxWidth: '420px' },
  title: { fontSize: '1.5rem', fontWeight: 'bold', color: '#1f2937', textAlign: 'center', marginBottom: '0.25rem' },
  subtitle: { fontSize: '0.85rem', color: '#6b7280', textAlign: 'center', marginBottom: '1.5rem' },
  inputGroup: { marginBottom: '1rem', display: 'flex', flexDirection: 'column' },
  label: { fontSize: '0.875rem', fontWeight: '600', color: '#374151', marginBottom: '0.25rem' },
  input: { padding: '0.5rem 0.75rem', fontSize: '1rem', borderRadius: '6px', border: '1px solid #d1d5db', outline: 'none' },
  errorText: { fontSize: '0.75rem', color: 'red', marginTop: '0.25rem', fontWeight: '500' },
  button: { width: '100%', padding: '0.65rem', fontSize: '1rem', fontWeight: '600', color: '#ffffff', backgroundColor: '#2563eb', border: 'none', borderRadius: '6px', cursor: 'pointer', marginTop: '0.5rem' }
};

export default Register;