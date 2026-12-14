import { betterAuth } from "better-auth"
import { APIError } from "better-auth/api"
import { MongoClient, ObjectId } from "mongodb"
import { mongodbAdapter } from "@better-auth/mongo-adapter"

const client = new MongoClient(process.env.BETTER_AUTH_DB_URI as string)
const db = client.db("beardoo")

export const BLOCKED_ACCOUNT_MESSAGE =
  "Your account has been blocked. Please contact Beardoo."

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  user: {
    additionalFields: {
      role: {
        type: ["customer", "admin"],
        required: false,
        defaultValue: "customer",
        input: false,
        index: true,
      },
      isBlocked: {
        type: "boolean",
        required: false,
        defaultValue: false,
        input: false,
      },
      phone: {
        type: "string",
        required: false,
        defaultValue: "",
        input: true,
      },
    },
  },
  databaseHooks: {
    session: {
      create: {
        // Runs for every sign-in method, including Google.
        before: async (session) => {
          const user = await db.collection("user").findOne({
            _id: new ObjectId(session.userId),
          })

          if (user?.isBlocked) {
            throw new APIError("FORBIDDEN", {
              code: "ACCOUNT_BLOCKED",
              message: BLOCKED_ACCOUNT_MESSAGE,
            })
          }
        },
      },
    },
  },
  onAPIError: {
    errorURL: "/sign-in",
  },
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
  database: mongodbAdapter(db, {
    client,
  }),
})
