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

// Schema de validação para a categoria
const categorySchema = yup.object({
  name: yup.string().required('O nome da categoria é obrigatório'),
  color: yup.string().required('A cor é obrigatória'),
});

export default function CreateCategory() {
  const { control, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(categorySchema),
    defaultValues: { 
      name: '', 
      color: '#1976d2'
    }
  });

  const onSubmit = async (data: any) => {
    try {
      const response = await fetch('http://localhost:3000/categories', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      // JSON da resposta
      const result = await response.json();

      if (response.ok) {
        console.log('Categoria salva com sucesso:', result);
        alert('Categoria criada com sucesso!');
        reset(); 
      } else {
        alert(`Erro: ${result.message || 'Falha ao criar categoria.'}`);
      }
    } catch (error) {
      console.error('Erro de conexão:', error);
      alert('Servidor offline. Verifique o backend.');
    }
  };

  return (
    <Container maxWidth="xs">
      <Paper elevation={3} sx={{ p: 4, mt: 8 }}>
        <Typography variant="h6" align="center" gutterBottom>
          Nova Categoria
        </Typography>

        <Box component="form" onSubmit={handleSubmit(onSubmit)}>
          
          <Controller 
            name="name" 
            control={control} 
            render={({ field }) => (
              <TextField 
                {...field} 
                fullWidth 
                label="Nome (Ex: Alimentação)" 
                margin="normal" 
                error={!!errors.name} 
                helperText={errors.name?.message} 
              />
            )} 
          />

          <Controller 
            name="color" 
            control={control} 
            render={({ field }) => (
              <TextField 
                {...field} 
                fullWidth 
                type="color"
                label="Cor da Categoria" 
                margin="normal" 
                error={!!errors.color} 
                helperText={errors.color?.message}
                sx={{ '& input': { cursor: 'pointer', height: '50px' } }}
              />
            )} 
          />

          <Button 
            type="submit" 
            variant="contained" 
            fullWidth 
            sx={{ mt: 3, py: 1.5 }}
          >
            Salvar Categoria
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}