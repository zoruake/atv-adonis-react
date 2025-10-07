import React from 'react';
import { Container, Title, InfoBox, Label, Value } from './style';

export default function ContaCorrente() {
  // Dados fictícios
  const conta = {
    numeroConta: '12345-6',
    numeroAgencia: '0001',
    saldo: 2500.75,
  };

  return (
    <Container>
      <Title>Conta Corrente</Title>

      <InfoBox>
        <Label>Agência:</Label>
        <Value>{conta.numeroAgencia}</Value>
      </InfoBox>

      <InfoBox>
        <Label>Número da Conta:</Label>
        <Value>{conta.numeroConta}</Value>
      </InfoBox>

      <InfoBox>
        <Label>Saldo:</Label>
        <Value>R$ {conta.saldo.toFixed(2)}</Value>
      </InfoBox>
    </Container>
  );
}
