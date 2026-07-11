import { input } from "@inquirer/prompts";
import chalk from "chalk";
import gradient from "gradient-string";
import ora from "ora";
import { configDotenv } from "dotenv";
configDotenv();

import { evaluatorResponseStream } from "../controller/evaluator.js";

console.clear();

console.log(
  gradient.pastel.multiline(`
███████╗███████╗████████╗██╗   ██╗ █████╗ ██████╗ ██╗   ██╗
██╔════╝██╔════╝╚══██╔══╝██║   ██║██╔══██╗██╔══██╗╚██╗ ██╔╝
█████╗  ███████╗   ██║   ██║   ██║███████║██████╔╝ ╚████╔╝
██╔══╝  ╚════██║   ██║   ██║   ██║██╔══██║██╔══██╗  ╚██╔╝
███████╗███████║   ██║   ╚██████╔╝██║  ██║██║  ██║   ██║
╚══════╝╚══════╝   ╚═╝    ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝   ╚═╝
`),
);

console.log();

const prompt = await input({
  message: chalk.cyan("Enter your prompt:"),
});

const spinner = ora("Generating responses...").start();

try {
  spinner.stop();

  console.log(chalk.green("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"));
  console.log(chalk.bold("Estuary Response\n"));

  await evaluatorResponseStream(prompt, (token) => {
    process.stdout.write(token);
  });

  console.log(chalk.green("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n"));
} catch (err) {
  spinner.fail("Generation failed");
  console.error(chalk.red(err.message));
}
