export function cleanInput(input) {
    return input.trim().toLowerCase().split(/\s+/);
}
export function startREPL(state) {
    state.rl.prompt();
    state.rl.on("line", async (input) => {
        const words = cleanInput(input);
        const command = state.commands[words[0]];
        if (words.length === 0) {
            state.rl.prompt();
            return;
        }
        if (command) {
            try {
                await command.callback(state, ...words.splice(1));
            }
            catch (e) {
                if (e instanceof Error) {
                    console.log(`An error was thrown: ${e.message}`);
                }
                else {
                    console.log(`Unknown error was thrown: ${e}`);
                }
            }
        }
        else {
            console.log("Unknown command");
        }
        state.rl.prompt();
    });
}
