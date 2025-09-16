'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { Calendar, momentLocalizer, Views, DateLocalizer } from 'react-big-calendar';
import withDragAndDrop, { EventInteractionArgs } from 'react-big-calendar/lib/addons/dragAndDrop';
import moment from 'moment';
import { Task } from '@/types/task';

// Import CSS for react-big-calendar
import 'react-big-calendar/lib/css/react-big-calendar.css';
import 'react-big-calendar/lib/addons/dragAndDrop/styles.css';

const DragAndDropCalendar = withDragAndDrop<Task, object>(Calendar);
const localizer = momentLocalizer(moment);

export default function TaskTracker() {
  const [tasks, setTasks] = useState<Task[]>([]);

  // Apply custom styles for dark theme
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      .rbc-calendar {
        font-family: var(--font-sans), system-ui, sans-serif;
        background-color: hsl(var(--card));
        color: hsl(var(--card-foreground));
      }
      
      .rbc-event {
        background-color: hsl(var(--primary)) !important;
        border: none !important;
        border-radius: 6px !important;
        padding: 4px 8px !important;
        font-weight: 500 !important;
        color: hsl(var(--primary-foreground)) !important;
        box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
      }
      
      .rbc-event:hover {
        background-color: hsl(var(--primary) / 0.9) !important;
        transform: translateY(-1px);
        transition: all 0.2s ease;
      }
      
      .rbc-event:focus {
        outline: 2px solid hsl(var(--ring));
        outline-offset: 2px;
      }
      
      .rbc-time-slot {
        border-top: 1px solid hsl(var(--border)) !important;
      }
      
      .rbc-timeslot-group {
        border-bottom: 1px solid hsl(var(--border)) !important;
      }
      
      .rbc-time-gutter {
        background-color: hsl(var(--muted)) !important;
        border-right: 1px solid hsl(var(--border)) !important;
      }
      
      .rbc-time-gutter .rbc-timeslot-group {
        border-bottom: 1px solid hsl(var(--border)) !important;
      }
      
      .rbc-time-header {
        border-bottom: 1px solid hsl(var(--border)) !important;
      }
      
      .rbc-time-header-content {
        border-left: 1px solid hsl(var(--border)) !important;
      }
      
      .rbc-header {
        background-color: hsl(var(--muted)) !important;
        font-weight: 600 !important;
        color: hsl(var(--muted-foreground)) !important;
        padding: 12px !important;
        border-bottom: 1px solid hsl(var(--border)) !important;
        font-size: 14px;
      }
      
      .rbc-header + .rbc-header {
        border-left: 1px solid hsl(var(--border)) !important;
      }
      
      .rbc-today {
        background-color: hsl(var(--accent)) !important;
      }
      
      .rbc-toolbar {
        margin-bottom: 1rem !important;
        padding: 1rem 0 !important;
      }
      
      .rbc-toolbar button {
        background-color: hsl(var(--secondary)) !important;
        border: 1px solid hsl(var(--border)) !important;
        color: hsl(var(--secondary-foreground)) !important;
        padding: 8px 16px !important;
        font-weight: 500 !important;
        border-radius: 6px !important;
        transition: all 0.2s ease !important;
        font-size: 14px !important;
      }
      
      .rbc-toolbar button:hover {
        background-color: hsl(var(--accent)) !important;
        border-color: hsl(var(--border)) !important;
        transform: translateY(-1px);
        box-shadow: 0 2px 4px 0 rgb(0 0 0 / 0.1);
      }
      
      .rbc-toolbar button:focus {
        outline: 2px solid hsl(var(--ring)) !important;
        outline-offset: 2px !important;
      }
      
      .rbc-toolbar button.rbc-active {
        background-color: hsl(var(--primary)) !important;
        color: hsl(var(--primary-foreground)) !important;
        border-color: hsl(var(--primary)) !important;
        box-shadow: 0 2px 4px 0 rgb(0 0 0 / 0.2);
      }
      
      .rbc-toolbar button.rbc-active:hover {
        background-color: hsl(var(--primary) / 0.9) !important;
      }
      
      .rbc-toolbar-label {
        color: hsl(var(--foreground)) !important;
        font-weight: 600 !important;
        font-size: 18px !important;
      }
      
      .rbc-time-content {
        border-top: 1px solid hsl(var(--border)) !important;
      }
      
      .rbc-allday-cell {
        background-color: hsl(var(--muted)) !important;
      }
      
      .rbc-row-bg .rbc-day-bg {
        border-left: 1px solid hsl(var(--border)) !important;
      }
      
      .rbc-row-bg .rbc-day-bg + .rbc-day-bg {
        border-left: 1px solid hsl(var(--border)) !important;
      }
      
      .rbc-time-view {
        border: 1px solid hsl(var(--border)) !important;
        border-radius: 8px !important;
        overflow: hidden;
      }
      
      .rbc-time-header-gutter {
        background-color: hsl(var(--muted)) !important;
      }
      
      .rbc-current-time-indicator {
        background-color: hsl(var(--destructive)) !important;
        height: 2px !important;
      }
      
      .rbc-slot-selection {
        background-color: hsl(var(--primary) / 0.2) !important;
        border: 2px solid hsl(var(--primary)) !important;
      }
      
      @media (max-width: 768px) {
        .rbc-toolbar {
          flex-direction: column !important;
          gap: 12px !important;
        }
        
        .rbc-toolbar .rbc-btn-group {
          display: flex !important;
          gap: 4px !important;
        }
        
        .rbc-toolbar button {
          padding: 6px 12px !important;
          font-size: 12px !important;
        }
      }
    `;
    document.head.appendChild(style);
    
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const handleSelectSlot = useCallback((slotInfo: { start: Date; end: Date }) => {
    const title = prompt('Enter task name:');
    if (title) {
      const newTask: Task = {
        id: Date.now().toString(),
        title,
        start: slotInfo.start,
        end: slotInfo.end
      };
      
      setTasks(prevTasks => [...prevTasks, newTask]);
    }
  }, []);

  const handleSelectEvent = useCallback((event: Task) => {
    const newTitle = prompt('Edit task name:', event.title);
    if (newTitle !== null) {
      setTasks(prevTasks => 
        prevTasks.map(task => 
          task.id === event.id ? { ...task, title: newTitle } : task
        )
      );
    }
  }, []);

  const handleEventDrop = useCallback((args: EventInteractionArgs<Task>) => {
    const { event, start, end } = args;
    const startDate = start instanceof Date ? start : new Date(start);
    const endDate = end instanceof Date ? end : new Date(end);
    
    setTasks(prevTasks => 
      prevTasks.map(task => 
        task.id === event.id ? { ...task, start: startDate, end: endDate } : task
      )
    );
  }, []);

  const handleEventResize = useCallback((args: EventInteractionArgs<Task>) => {
    const { event, start, end } = args;
    const startDate = start instanceof Date ? start : new Date(start);
    const endDate = end instanceof Date ? end : new Date(end);
    
    setTasks(prevTasks => 
      prevTasks.map(task => 
        task.id === event.id ? { ...task, start: startDate, end: endDate } : task
      )
    );
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-3 tracking-tight">
            Task Tracker
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Click on the calendar to create tasks. Drag and resize to adjust timing.
          </p>
        </div>
        
        <div className="bg-card rounded-xl shadow-xl border border-border p-6 overflow-hidden">
          <div className="w-full">
          <DragAndDropCalendar
            localizer={localizer}
            events={tasks}
            startAccessor="start"
            endAccessor="end"
            style={{ height: 'calc(100vh - 8rem)' }}
            selectable
            resizable
            onEventDrop={handleEventDrop}
            onEventResize={handleEventResize}
            onSelectSlot={handleSelectSlot}
            onSelectEvent={handleSelectEvent}
            views={[Views.WEEK, Views.DAY]}
            defaultView={Views.DAY}
            step={15}
            timeslots={4}
            min={new Date(2024, 0, 1, 6, 0, 0)}
            max={new Date(2024, 0, 1, 22, 0, 0)}
            formats={{
              timeGutterFormat: 'HH:mm',
              eventTimeRangeFormat: ({ start, end }: { start: Date; end: Date }, culture?: string, localizer?: DateLocalizer) => {
                if (!localizer) return '';
                const cultureStr = culture || 'en';
                return localizer.format(start, 'HH:mm', cultureStr) + ' - ' + localizer.format(end, 'HH:mm', cultureStr);
              }
            }}
            popup
          />
          </div>
        </div>
      </div>
    </div>
  );
}
