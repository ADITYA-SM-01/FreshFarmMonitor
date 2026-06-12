package com.example.onionauth.util;

import java.security.SecureRandom;
import java.util.Base64;

public class JwtSecretGenerator {
    public static void main(String[] args) {
        int bytes = 32; // default for HS256
        if (args.length > 0) {
            try {
                bytes = Integer.parseInt(args[0]);
            } catch (NumberFormatException e) {
                System.err.println("Invalid byte size specified, using 32 bytes");
            }
        }

        SecureRandom random = new SecureRandom();
        byte[] key = new byte[bytes];
        random.nextBytes(key);
        String base64Key = Base64.getEncoder().encodeToString(key);

        String nl = System.lineSeparator();
        System.out.println("--- JWT SECRET (Base64) ---");
        System.out.println(base64Key);
        System.out.println("---------------------------");
        System.out.println("Commands to set the environment variable:");
        System.out.println();
        System.out.println("Linux / macOS (bash):");
        System.out.println("  export APP_JWT_SECRET=\"" + base64Key + "\"");
        System.out.println();
        System.out.println("Windows PowerShell:");
        System.out.println("  $env:APP_JWT_SECRET = \"" + base64Key + "\"");
        System.out.println();
        System.out.println("Note: do NOT commit this secret to version control.");
    }
}
