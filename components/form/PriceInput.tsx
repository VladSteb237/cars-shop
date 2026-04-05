import { Label } from "../ui/label";
import { Input } from "../ui/input";

const name = "price";
type FormInputNumberProps = {
  defaultValue?: number;
};

const PriceInput = (props: FormInputNumberProps) => {
  const { defaultValue } = props;
  //console.log(props);
  return (
    <div className="mb-2">
      <Label htmlFor="price" className="capitalize">
        Price ($)
      </Label>
      <Input
        id={name}
        type="number"
        name={name}
        min={0}
        defaultValue={defaultValue || 15000}
        required
      />
    </div>
  );
};

export default PriceInput;
