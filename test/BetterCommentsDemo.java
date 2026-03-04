public class BetterCommentsDemo {

    // ! ALERT: Ye main method bahut important hai
    public static void main(String[] args) {

        // TODO: User input ka handling improve karna
        String userName = "Akash";

        // * NOTE: Ye simple greeting print karega
        System.out.println("Hello, " + userName + "!");

        // ? QUESTION: Kya hum isme aur languages support kare?
        boolean isSupported = true;

        // @INFO: Java version check karne ke liye
        String javaVersion = System.getProperty("java.version");
        System.out.println("Running on Java version: " + javaVersion);

        // ! ALERT: Conditional check ka demo
        if (isSupported) {
            // * INFO: System ready hai
            System.out.println("Feature is supported.");
        } else {
            // !Alert  Feature supported nahi hai
            System.out.println("Feature not supported.");
        }

        // TODO: Future improvement - add more personalized messages
    }
}