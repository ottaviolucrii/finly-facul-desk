import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { 
  TextField, 
  Button, 
  Box, 
  Typography, 
  Paper, 
  MenuItem, 
  InputAdornment, 
  Container 
} from '@mui/material';

// schema de validação 
const transactionSchema = yup.object({
  description: yup.string().required('A descrição é obrigatória'),
  amount: yup.string().required('O valor é obrigatório'),
  type: yup.string().required('Selecione o tipo'),
});

export default function CreateTransaction() {
  const { control, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(transactionSchema),
    defaultValues: { 
      description: '', 
      amount: '', 
      type: 'expense' 
    }
  });

  const onSubmit = async (data: any) => {
    // converte para centavos pra salvar no banco
    const amountInCents = Math.round(parseFloat(data.amount) * 100);
    
    const payload = {
      description: data.description,
      amount_cents: amountInCents,
      type: data.type
    };

    console.log("Enviando para o Back-end:", payload);

    try {
      const response = await fetch('http://localhost:3000/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok) {
        console.log('Dados salvos:', result); 
        alert('Criado com sucesso!');
        reset(); 
      } else {
        alert(`Erro: ${result.message || 'Falha na operação.'}`);
      }
    } catch (error) {
      console.error('Erro de conexão:', error);
      alert('Falha ao conectar ao servidor.');
    }
  };

  return (
    <Container maxWidth="xs">
      <Paper elevation={3} sx={{ p: 4, mt: 8 }}>
        <Typography variant="h6" align="center" gutterBottom>
          Nova Transação
        </Typography>

        <Box component="form" onSubmit={handleSubmit(onSubmit)}>
          
          <Controller 
            name="description" 
            control={control} 
            render={({ field }) => (
              <TextField 
                {...field} 
                fullWidth 
                label="Descrição" 
                margin="normal" 
                error={!!errors.description} 
                helperText={errors.description?.message} 
              />
            )} 
          />
        {/* valor*/}
          <Controller 
            name="amount" 
            control={control} 
            render={({ field }) => (
              <TextField 
                {...field} 
                fullWidth 
                label="Valor" 
                margin="normal" 
                type="number"
                error={!!errors.amount} 
                helperText={errors.amount?.message}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">R$</InputAdornment>
                    ),
                  },
                }}
              />
            )} 
          />

          {/* Seletor de Tipo */}
          <Controller 
            name="type" 
            control={control} 
            render={({ field }) => (
              <TextField 
                {...field} 
                select 
                fullWidth 
                label="Tipo" 
                margin="normal"
                error={!!errors.type} 
                helperText={errors.type?.message}
              >
                <MenuItem value="income">Receita</MenuItem>
                <MenuItem value="expense">Despesa</MenuItem>
              </TextField>
            )} 
          />

          <Button 
            type="submit" 
            variant="contained" 
            fullWidth 
            sx={{ mt: 3, py: 1.5 }}
          >
            Registrar
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}