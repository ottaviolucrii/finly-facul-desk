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

// Validação Yup mapeando as regras da sua tabela 'accounts'
const accountSchema = yup.object({
  name: yup.string().required('O nome da conta é obrigatório'),
  type: yup.string().required('Selecione o tipo de conta'),
  initialBalance: yup.string().required('Informe o saldo inicial'),
});

export default function CreateAccount() {
  const { control, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(accountSchema),
    defaultValues: { 
      name: '', 
      type: 'checking', 
      initialBalance: '' 
    }
  });

  const onSubmit = async (data: any) => {
    // Converte o saldo digitado para centavos (BigInt)
    const balanceInCents = Math.round(parseFloat(data.initialBalance) * 100);
    
    const payload = {
      name: data.name,
      type: data.type,
      balance_cents: balanceInCents,
    };

    console.log("Enviando para o Back-end:", payload);

    try {
      const response = await fetch('http://localhost:3000/accounts', {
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
      alert('Falha ao conectar com o servidor.');
    }
  };

  return (
    <Container maxWidth="xs">
      <Paper elevation={3} sx={{ p: 4, mt: 8 }}>
        <Typography variant="h6" align="center" gutterBottom>
          Nova Conta Bancária
        </Typography>

        <Box component="form" onSubmit={handleSubmit(onSubmit)}>
          
          <Controller 
            name="name" 
            control={control} 
            render={({ field }) => (
              <TextField 
                {...field} 
                fullWidth 
                label="Nome da Conta (Ex: Nubank)" 
                margin="normal" 
                error={!!errors.name} 
                helperText={errors.name?.message} 
              />
            )} 
          />

          <Controller 
            name="initialBalance" 
            control={control} 
            render={({ field }) => (
              <TextField 
                {...field} 
                fullWidth 
                label="Saldo Inicial" 
                margin="normal" 
                type="number"
                error={!!errors.initialBalance} 
                helperText={errors.initialBalance?.message}
                slotProps={{
                  input: { 
                    startAdornment: <InputAdornment position="start">R$</InputAdornment> 
                  }
                }}
              />
            )} 
          />

          <Controller 
            name="type" 
            control={control} 
            render={({ field }) => (
              <TextField 
                {...field} 
                select 
                fullWidth 
                label="Tipo de Conta" 
                margin="normal"
                error={!!errors.type} 
                helperText={errors.type?.message}
              >
                <MenuItem value="checking">Conta Corrente</MenuItem>
                <MenuItem value="savings">Conta Poupança</MenuItem>
                <MenuItem value="credit">Cartão de Crédito</MenuItem>
                <MenuItem value="investment">Investimentos</MenuItem>
              </TextField>
            )} 
          />

          <Button 
            type="submit" 
            variant="contained" 
            fullWidth 
            color="success"
            sx={{ mt: 3, py: 1.5 }}
          >
            Salvar Conta
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}