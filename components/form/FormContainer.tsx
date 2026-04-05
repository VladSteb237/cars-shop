"use client";
import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ActionResponse, actionFunction } from "@/utils/types";

const initialState: ActionResponse = {
  message: "",
  status: undefined,
};

const FormContainer = ({
  action,
  reloadOnSuccess = false,
  children,
}: {
  action: actionFunction;
  reloadOnSuccess?: boolean;
  children: React.ReactNode;
}) => {
  const router = useRouter();
  const [state, formAction] = useActionState(action, initialState);

  useEffect(() => {
    if (state.message) {
      if (state.status === "error") {
        toast.error(state.message);
      } else {
        toast.success(state.message);
        if (reloadOnSuccess) {
          window.setTimeout(() => {
            router.refresh();
          }, 250);
        }
      }
    }
  }, [reloadOnSuccess, router, state.message, state.status]);

  return <form action={formAction}>{children}</form>;
};

export default FormContainer;
