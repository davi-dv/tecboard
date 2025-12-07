import { Button } from "../Button";
import { FieldSet } from "../FieldSet";
import { Input } from "../Input";
import { Label } from "../Label";
import { ListSuspense } from "../ListSuspense";
import { TitleText } from "../Title";
import "./form.css";

export function FormEvent({ themes, onSubmit }) {
  function handleSubmit(formData) {
    const selectedThemeId = formData.get("tema");
    const theme = themes.find((item) => String(item.id) === selectedThemeId);

    const event = {
      cover: formData.get("enderecocapa"),
      theme,
      date: new Date(formData.get("dataEvento")),
      title: formData.get("nomeEvento"),
    };

    onSubmit(event);
    console.log("EVENTO GERADO:", event);
  }

  return (
    <form className="form" action={handleSubmit}>
      <TitleText>Preencha para criar um evento:</TitleText>

      <div className="fields">
        <FieldSet>
          <Label htmlFor="nomeEvento">Qual o nome do evento?</Label>
          <Input type="text" id="nomeEvento" name="nomeEvento" />
        </FieldSet>

        <FieldSet>
          <Label htmlFor="enderecocapa">
            Qual o endereço da imagem de capa?
          </Label>
          <Input type="text" id="enderecocapa" name="enderecocapa" />
        </FieldSet>

        <FieldSet>
          <Label htmlFor="dataEvento">Data do evento</Label>
          <Input type="date" id="dataEvento" name="dataEvento" />
        </FieldSet>

        <FieldSet>
          <Label htmlFor="tema">Tema do evento</Label>
          <ListSuspense id="tema" name="tema" themes={themes} />
        </FieldSet>
      </div>

      <div className="actions">
        <Button>Criar Evento</Button>
      </div>
    </form>
  );
}
