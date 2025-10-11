import React from 'react';

const ServiceComparison = ({ services }) => {
  const comparisonHeaders = [
    'Time to Impact',
    'Investment',
    'Reporting Frequency',
    'Avg. Contract Length',
    'Team Size',
    'Setup Complexity'
  ];

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-border">
        <thead className="bg-surface">
          <tr>
            <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-text-primary sm:pl-6">
              Service
            </th>
            {comparisonHeaders.map(header => (
              <th key={header} scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-text-primary">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border bg-card">
          {services.map((service) => (
            <tr key={service.id}>
              <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-text-primary sm:pl-6">
                {service.title}
              </td>
              {service.comparison.map((value, index) => (
                <td key={index} className="whitespace-nowrap px-3 py-4 text-sm text-text-secondary">
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ServiceComparison;
