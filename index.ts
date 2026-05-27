import { llm } from "./llm";

async function main() {
    const data = await llm('Hey, who are you?');

    const { choices } = data as any;

    choices.forEach((choice: any) => {
        console.log(choice.message.content);
    });

}

main();