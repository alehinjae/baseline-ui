import { Button, Dialog, Stack, Text } from 'baseline-ui'

const regras = [
  'Use fotos e textos que sejam seus ou que tenham autorização.',
  'Não publique dados pessoais de outras pessoas.',
  'Identifique conteúdo pago como publicidade.',
  'Responda às denúncias em até cinco dias.',
  'Guarde os arquivos originais por um ano.',
  'Avise a equipe antes de apagar um projeto compartilhado.',
]

export default function TextoLongo() {
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button variant="outline" />}>Ler as regras</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop />
        {/* se não couber na tela, o Popup rola e a leitura começa no título */}
        <Dialog.Popup>
          <Dialog.Title>Regras de publicação</Dialog.Title>
          <Stack gap={4}>
            {regras.map((regra) => (
              <Text key={regra}>{regra}</Text>
            ))}
            <Dialog.Actions>
              <Dialog.Close render={<Button />}>Fechar</Dialog.Close>
            </Dialog.Actions>
          </Stack>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
