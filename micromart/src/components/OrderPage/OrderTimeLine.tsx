import { CheckCircle2 } from "lucide-react";

interface TimelineEvent {
  title: string;
  description: string;
  time: string;
  completed: boolean;
}

interface OrderTimelineProps {
  events: TimelineEvent[];
}

export const OrderTimeline = ({ events }: OrderTimelineProps) => {
  return (
    <div>
      <h3 className="font-semibold text-lg mb-4">Order Timeline</h3>
      <div className="space-y-4">
        {events.map((event, index) => (
          <div key={index} className="flex gap-4 relative">
            {index !== events.length - 1 && (
              <div className="absolute left-2.5 top-8 bottom-0 w-0.5 bg-gray-300" />
            )}

            <div
              className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${
                event.completed ? "bg-blue-500" : "bg-gray-300"
              }`}
            >
              {event.completed && (
                <CheckCircle2 className="w-3 h-3 text-white" />
              )}
            </div>

            <div className="flex-1 pb-4">
              <div className="flex justify-between items-start mb-1">
                <h4
                  className={`font-medium ${
                    event.completed ? "text-gray-900" : "text-gray-500"
                  }`}
                >
                  {event.title}
                </h4>
                <span className="text-xs text-gray-500">{event.time}</span>
              </div>
              <p className="text-sm text-gray-500">{event.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
