import { Queue, Worker } from "bullmq"; import IORedis from "ioredis"; import { env } from "../config/env.js"; import { findExecution } from "../repositories/executionRepository.js"; import { orchestrate } from "../agents/orchestrator.js";
let queue; let mode="memory";
if(env.redisUrl){const connection=new IORedis(env.redisUrl,{maxRetriesPerRequest:null});queue=new Queue("executions",{connection});new Worker("executions",async job=>{const execution=await findExecution(job.data.executionId,job.data.owner);if(execution)await orchestrate(execution)},{connection});mode="redis"}
export function getQueueMode(){return mode}
export async function enqueueExecution(execution){if(queue)return queue.add("execute",{executionId:execution.id,owner:execution.owner},{attempts:3,backoff:{type:"exponential",delay:1000}});setImmediate(()=>orchestrate(execution));return{mode:"memory"}}
