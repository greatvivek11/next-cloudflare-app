import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const ext = ['ts', 'tsx', 'js', 'jsx'];

async function check() {
  console.time('check');
  const paths = ['./app', './components', './db', './lib'];
  for (const path of paths) {
    try {
      const files = await getFilteredFiles(path);
      await checkFiles(files, path);
      console.timeEnd('check');
      return "All good! Don't forget to commit your changes.👍";
    } catch (error) {
      throw new Error(`Error while checking files in ${path}: ${error}`);
    }
  }
}

async function getFilteredFiles(path: string): Promise<string[]> {
  try {
    const files = await readdir(path, { recursive: true });
    return files.filter((file) => ext.includes(file.split('.').pop() as string));
  } catch (error) {
    throw new Error(`Error reading files in ${path}: ${error}`);
  }
}

async function checkFiles(files: string[], path: string): Promise<void> {
  for (const file of files) {
    try {
      const content = await readFile(`${path}/${file}`, 'utf-8');
      if (content.includes('// @ts-nocheck') || content.includes('// @ts-ignore')) {
        throw new Error(`// @ts-nocheck/ignore found in ${file}`);
      }
      if (content.includes('process.env') || content.includes('import.meta.env')) {
        throw new Error(`Found environment variables in ${file}. Use getEnvValue(<key>) instead.`);
      }
    } catch (error) {
      throw new Error(`Error while checking file ${file}: ${error}`);
    }
  }
}

check()
  .then((output) => {
    console.log(output);
  })
  .catch((error) => {
    console.error(error);
    throw '';
  });
