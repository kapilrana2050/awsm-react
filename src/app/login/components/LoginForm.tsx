"use client";

import { ILoginResponse, useAuth } from "@/app/context/auth-context";
import FormInputField from "@/components/form/FormInputField";
import { useInputField } from "@/hooks/useInputField";
import { Box, Button, Grid } from "@mui/material";
import { useRouter } from "next/navigation";

export default function LoginForm() {
    const email = useInputField('', { required: true });
    const password = useInputField('', { required: true });

    const { login } = useAuth()
    const router = useRouter()
    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const loginData: ILoginResponse = await login(
                {
                    email: email.value as string,
                    password: password.value as string
                }
            )
            if(loginData) {
                router.push('/homeNew');
            }
        } catch (error) {
            
        }
    }

  return (
    <Grid container style={{ height: "100vh" }}>
      <Grid
        size={{ xs: 12, lg: 6 }}
        sx={{
          px: 4,
          display: "flex",
          alignItems: "center",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <Box component={"form"} onSubmit={handleSubmit} sx={{ width: "500px" }}>
          <FormInputField label={"Email"} placeholder="Enter email" { ...email }/>
          <FormInputField label={"Password"} {...password} placeholder="Enter password" />
          <Button onClick={handleSubmit} variant="contained">login</Button>
        </Box>
      </Grid>
      <Grid size={{ xs: 12, lg: 6 }}></Grid>
    </Grid>
  );
}
