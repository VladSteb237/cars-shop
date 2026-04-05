"use client";
import { PenSquare, Trash2 } from "lucide-react";
import { useFormStatus } from "react-dom";
import { Button } from "../ui/button";
import { ReloadIcon } from "@radix-ui/react-icons";
import { toast } from "sonner";

type actionType = "edit" | "delete";

const IconButton = ({ actionType }: { actionType: actionType }) => {
  const { pending } = useFormStatus();

  const renderIcons = () => {
    switch (actionType) {
      case "edit":
        return <PenSquare className="w-5 h-5" />;
      case "delete":
        return <Trash2 className="w-5 h-5" />;
      default:
        const never: never = actionType;
        throw new Error(`Invalid action type: ${never}`);
    }
  };
  return (
    <Button
      type="submit"
      size={"icon"}
      variant={"link"}
      className="p-2 cursor-pointer">
      {pending ? <ReloadIcon className="animate-spin" /> : renderIcons()}
    </Button>
  );
};

export default IconButton;
