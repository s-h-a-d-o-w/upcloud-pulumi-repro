import pulumi from "@pulumi/pulumi";
import upcloud from "@upcloud/pulumi-upcloud";

const config = new pulumi.Config();

export const region = config.get("region") ?? "europe-2";

function requireConfigOrEnvSecret(
  configKey: string,
  envKey: string,
): pulumi.Output<string> {
  const fromConfig = config.getSecret(configKey);
  if (fromConfig) {
    return fromConfig;
  }
  const fromEnv = process.env[envKey];
  if (fromEnv) {
    return pulumi.secret(fromEnv);
  }
  throw new Error(
    `Missing ${configKey} config or ${envKey} environment variable`,
  );
}

export const upcloudUsername = requireConfigOrEnvSecret(
  "upcloudUsername",
  "UPCLOUD_USERNAME",
);

export const upcloudPassword = requireConfigOrEnvSecret(
  "upcloudPassword",
  "UPCLOUD_PASSWORD",
);

export const upcloudProvider = {
  provider: new upcloud.Provider("upcloud", {
    username: upcloudUsername,
    password: upcloudPassword,
  }),
};
