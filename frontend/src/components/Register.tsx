import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { TextField, Button, Box, Typography, Container, Paper } from '@mui/material';

// Schema de validação usando Yup conforme exigido no laboratório
const schema = yup.object({
  nomeCompleto: yup.string().required('Nome completo é obrigatório'),
  email: yup.string().email('E-mail inválido').required('E-mail obrigatório'),
  senha: yup.string().min(6, 'Mínimo 6 caracteres').required('Senha obrigatória'),
}).required();

export default function Register() {
  const { control, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  });

  // Função que envia os dados para o seu backend Fastify
  const onSubmit = async (data: any) => {
    try {
      const response = await fetch('http://localhost:3000/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          full_name: data.nomeCompleto,
          email: data.email,
          password: data.senha,
        }),
      });

      if (!response.ok) {
        throw new Error('Erro ao registrar usuário');
      }

      const result = await response.json();
      alert('Cadastro realizado com sucesso!');
      console.log('Resposta do servidor:', result);
    } catch (error) {
      console.error('Erro:', error);
      alert('Falha ao conectar com o servidor. Verifique se o backend está rodando.');
    }
  };

  return (
    <Container maxWidth="xs">
      <Paper elevation={3} sx={{ p: 4, mt: 8 }}>
        <Typography variant="h5" align="center" gutterBottom>
          Cadastro Finly
        </Typography>
        
        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 2 }}>
          {/* Campo Nome */}
          <Controller
            name="nomeCompleto"
            control={control}
            render={({ field }) => (
              <TextField 
                {...field} 
                fullWidth 
                label="Nome Completo" 
                margin="normal" 
                error={!!errors.nomeCompleto} 
                helperText={errors.nomeCompleto?.message} 
              />
            )}
          />

          {/* Campo E-mail */}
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

          {/* Campo Senha */}
          <Controller
            name="senha"
            control={control}
            render={({ field }) => (
              <TextField 
                {...field} 
                fullWidth 
                type="password"
                label="Senha" 
                margin="normal" 
                error={!!errors.senha} 
                helperText={errors.senha?.message} 
              />
            )}
          />

          <Button 
            type="submit" 
            fullWidth 
            variant="contained" 
            sx={{ mt: 3, mb: 2, py: 1.5 }}
          >
            Cadastrar
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}