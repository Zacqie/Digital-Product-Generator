
import React from 'react';
import type { ProductIdea } from '../types';
import { FeaturesIcon } from './icons/FeaturesIcon';
import { AudienceIcon } from './icons/AudienceIcon';
import { MonetizationIcon } from './icons/MonetizationIcon';
import { UspIcon } from './icons/UspIcon';

interface ProductIdeaCardProps {
  idea: ProductIdea;
}

interface InfoBlockProps {
    title: string;
    children: React.ReactNode;
    icon: React.ReactNode;
}

const InfoBlock: React.FC<InfoBlockProps> = ({ title, children, icon }) => (
    <div>
        <h3 className="flex items-center gap-2 text-sm font-semibold text-purple-300 uppercase tracking-wider">
            {icon}
            {title}
        </h3>
        <div className="mt-2 text-gray-300">{children}</div>
    </div>
);

export const ProductIdeaCard: React.FC<ProductIdeaCardProps> = ({ idea }) => {
  return (
    <div className="bg-gradient-to-br from-gray-800 to-gray-800/50 p-6 sm:p-8 rounded-xl shadow-2xl border border-gray-700">
      <div className="text-center mb-6 border-b border-gray-700 pb-6">
        <h2 className="text-3xl font-bold text-white">{idea.productName}</h2>
        <p className="mt-2 text-lg text-pink-400 italic">"{idea.tagline}"</p>
      </div>
      
      <div className="space-y-6">
        <div>
            <h3 className="text-sm font-semibold text-purple-300 uppercase tracking-wider mb-2">Product Description</h3>
            <p className="text-gray-300">{idea.description}</p>
        </div>

        <InfoBlock title="Core Features" icon={<FeaturesIcon className="w-5 h-5"/>}>
          <ul className="list-disc list-inside space-y-1">
            {idea.coreFeatures.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
        </InfoBlock>
        
        <div className="grid md:grid-cols-2 gap-6 pt-4 border-t border-gray-700/50">
            <InfoBlock title="Target Audience" icon={<AudienceIcon className="w-5 h-5"/>}>
                <p>{idea.targetAudience}</p>
            </InfoBlock>

            <InfoBlock title="Monetization Strategy" icon={<MonetizationIcon className="w-5 h-5"/>}>
                <p>{idea.monetizationStrategy}</p>
            </InfoBlock>
        </div>

        <InfoBlock title="Unique Selling Proposition" icon={<UspIcon className="w-5 h-5"/>}>
            <p className="font-medium text-gray-200">{idea.uniqueSellingProposition}</p>
        </InfoBlock>
      </div>
    </div>
  );
};
