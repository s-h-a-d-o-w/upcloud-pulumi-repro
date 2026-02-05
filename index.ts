import upcloud from "@upcloud/pulumi-upcloud";
import { region, upcloudProvider } from "./config.ts";

const objectStorage = new upcloud.ManagedObjectStorage(
  "dummy",
  {
    name: "dummy",
    region,
    configuredStatus: "started",
  },
  upcloudProvider,
);

const dummyBucket = new upcloud.ManagedObjectStorageBucket(
  "dummy-bucket",
  {
    serviceUuid: objectStorage.id,
    name: "dummy-bucket",
  },
  upcloudProvider,
);

export const objectStorageEndpoint = objectStorage.endpoints.apply(
  (e) => e[0]?.domainName,
);
export const dummyBucketName = dummyBucket.name;
