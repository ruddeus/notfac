import { platform, arch, cpus } from 'node:os';

console.log('Operating System Name:\n', platform());
console.log('OS Architecture:\n', arch());
console.log('CPU Information:\n', cpus());