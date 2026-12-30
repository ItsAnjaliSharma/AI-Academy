import { PlaygroundId } from '../../types/notes';
import { ActivationPlayground } from './ActivationPlayground';
import { GradientDescentPlayground } from './GradientDescentPlayground';
import { AttentionPlayground } from './AttentionPlayground';
import { LLMSamplingPlayground } from './LLMSamplingPlayground';
import { RagPlayground } from './RagPlayground';
import { LangGraphPlayground } from './LangGraphPlayground';
import { FastApiPlayground } from './FastApiPlayground';
import { AnimatedNeuralFlowPlayground } from './AnimatedNeuralFlowPlayground';

export function PlaygroundRenderer({ id }: { id: PlaygroundId }) {
  switch (id) {
    case 'activation':
      return <ActivationPlayground />;
    case 'gradient-descent':
      return <GradientDescentPlayground />;
    case 'attention':
      return <AttentionPlayground />;
    case 'llm-sampling':
      return <LLMSamplingPlayground />;
    case 'rag':
      return <RagPlayground />;
    case 'langgraph':
      return <LangGraphPlayground />;
    case 'fastapi':
      return <FastApiPlayground />;
    case 'neural-flow':
      return <AnimatedNeuralFlowPlayground />;
  }
}
