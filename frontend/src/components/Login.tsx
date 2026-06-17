import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { 
  TextField, 
  Button, 
  Box, 
  Typography, 
  Paper, 
  Container 
} from '@mui/material';

// Validações
const loginSchema = yup.object({
  email: yup.string()
    .email('Formato de e-mail inválido')
    .required('O e-mail é obrigatório'),
  password: yup.string()
    .min(6, 'A senha deve ter pelo menos 6 caracteres')
    .required('A senha é obrigatória'),
});

export default function Login() {
  const { control, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: '',
      password: ''
    }
  });

  const onSubmit = async (data: any) => {
    try {
      const response = await fetch('http://localhost:3000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: data.email,
          password: data.password,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        alert(`Bem-vindo, ${result.profile?.full_name || 'usuário'}!`);
        // Salva o token JWT retornado pelo backend para usar nas próximas requisições
        if (result.token) {
          localStorage.setItem('finly_token', result.token);
        }
      } else {
        alert(result.message || 'E-mail ou senha incorretos.');
      }
    } catch (error) {
      console.error('Erro de conexão:', error);
      alert('Falha ao conectar com o servidor. Verifique se o backend está rodando.');
    }
  };

  return (
    <Container maxWidth="xs">
      <Paper elevation={3} sx={{ p: 4, mt: 8 }}>
        <Typography variant="h5" align="center" gutterBottom>
          Entrar no Finly
        </Typography>

        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 2 }}>
          
          <Controller 
            name="email" 
            control={control} 
            render={({ field }) => (
              <TextField 
                {...field} 
                fullWidth 
                label="E-mail" 
                margin="normal" 
                error={!!errors.email} 
                helperText={errors.email?.message} 
              />
            )} 
          />

          <Controller 
            name="password" 
            control={control} 
            render={({ field }) => (
              <TextField 
                {...field} 
                fullWidth 
                type="password"
                label="Senha" 
                margin="normal" 
                error={!!errors.password} 
                helperText={errors.password?.message} 
              />
            )} 
          />

          <Button 
            type="submit" 
            variant="contained" 
            fullWidth 
            sx={{ mt: 3, mb: 2, py: 1.5 }}
          >
            Entrar
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}