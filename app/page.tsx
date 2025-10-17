// app/page.tsx

'use client';

import React, { useState, useMemo, useCallback } from 'react';
// Import all the types and data
import { Stream, View, StreamHealth, DeploymentItem, MilestoneItem, MetricItem } from '@/types';
import { streamVersions, streamBlockers, homeData, deploymentData, deployedData, projectMilestones, projectMetrics } from '@/lib/data';

// ----------------------------------------------------------------------
// --- Shared Components (Helpers) ---
// ----------------------------------------------------------------------

// Placeholder for Chart Components - In a real app, you would use a library like Chart.js or D3 here.
const ChartPlaceholder: React.FC<{ id: string; name: string; healthData?: StreamHealth }> = ({ id, name, healthData }) => (
  <div id={id} className="chart-container flex-grow min-h-[100px] relative flex flex-col justify-center text-center text-gray-400 border border-dashed border-gray-200 rounded p-2">
    <i className="fas fa-chart-bar text-xl mb-1"></i>
    <p className="text-xs">{name} Chart Placeholder</p>
    {healthData && (
        <p className="text-[9px] mt-1">T: {healthData.todo}, IP: {healthData.inProgress}, D: {healthData.done}</p>
    )}
  </div>
);

// ----------------------------------------------------------------------
// --- Left Sidebar Component ---
// ----------------------------------------------------------------------

interface SidebarProps {
  selectedStream: Stream;
  setSelectedStream: (stream: Stream) => void;
  selectedVersion: string;
  setSelectedVersion: (version: string) => void;
  activeView: View;
}

const LeftSidebar: React.FC<SidebarProps> = ({ selectedStream, setSelectedStream, selectedVersion, setSelectedVersion, activeView }) => {
  const availableStreams = Object.keys(streamVersions) as Exclude<Stream, ''>[];
  const availableVersions = selectedStream ? streamVersions[selectedStream as Exclude<Stream, ''>] || [] : [];
  
  const blockersSummary = useMemo(() => {
    if (!selectedStream) {
      return <p className="text-center text-gray-500 text-sm p-4">Select a Stream to view blockers.</p>;
    }
    
    const streamData = streamBlockers[selectedStream as Exclude<Stream, ''>];
    if (!streamData || streamData.total === 0) {
      return <p className="text-center text-green-600 text-sm p-4">No active blockers for {selectedStream}.</p>;
    }

    const versionBlockers = Object.entries(streamData.versions).map(([version, count]) => (
      <div key={version} className="blocker-item flex justify-between items-center bg-red-50 p-2 rounded-md border-l-4 border-red-500 mb-2">
        <span className="text-xs font-medium text-gray-800">{version}</span>
        <span className="text-sm font-bold text-red-600">{count}</span>
      </div>
    ));

    return (
      <>
        <div className="text-center text-lg font-bold text-red-600 mb-3">Total Blockers: {streamData.total}</div>
        {versionBlockers}
      </>
    );
  }, [selectedStream]);

  const handleStreamChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedStream(e.target.value as Stream);
    setSelectedVersion(''); // Reset version when stream changes
  };

  return (
    <div id="left-sidebar" className="card card-scrollable bg-white rounded-xl shadow-md p-6 transition-transform duration-300 hover:-translate-y-1 flex flex-col gap-4">
      <div className="summary-section flex-shrink-0 border-b border-gray-200 pb-4">
        <h3 className="text-lg font-semibold mb-4">Stream Summary</h3>
        <div className="dropdown-container mb-4">
          <label htmlFor="stream-dropdown" className="block mb-2 font-medium text-gray-700 text-sm">Select Stream:</label>
          <select
            id="stream-dropdown"
            className="dropdown w-full p-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            value={selectedStream}
            onChange={handleStreamChange}
          >
            <option value="">-- Select a Stream --</option>
            {availableStreams.map((stream) => (
              <option key={stream} value={stream}>{stream}</option>
            ))}
          </select>
        </div>
        
        {/* Versions dropdown is conditionally rendered/styled based on selectedStream */}
        <div 
          className="dropdown-container" 
          id="versions-container" 
          style={{ display: availableVersions.length > 0 ? 'block' : 'none' }}
        >
          <label htmlFor="versions-dropdown" className="block mb-2 font-medium text-gray-700 text-sm">Select Build Version:</label>
          <select
            id="versions-dropdown"
            className="dropdown w-full p-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            value={selectedVersion}
            onChange={(e) => setSelectedVersion(e.target.value)}
          >
            <option value="">-- Select a Build Version --</option>
            {availableVersions.map((version) => (
              <option key={version} value={version}>{version}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="summary-section flex-grow flex flex-col min-h-0">
        <h3 className="text-lg font-semibold mb-4">Blockers Summary</h3>
        <div id="blockers-list" className="blockers-list flex-grow overflow-y-auto -mr-2 pr-2">
          {blockersSummary}
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------
// --- View Navigation Component ---
// ----------------------------------------------------------------------

interface NavProps {
  activeView: View;
  onSwitchView: (view: View) => void;
}

const ViewNavigation: React.FC<NavProps> = ({ activeView, onSwitchView }) => {
  const navItems: { view: View; icon: string; label: string }[] = [
    { view: 'home', icon: 'fas fa-home', label: 'Home' },
    { view: 'kanban', icon: 'fas fa-columns', label: 'Kanban' },
    { view: 'scrum', icon: 'fas fa-chart-line', label: 'Scrum Report' },
    { view: 'history', icon: 'fas fa-history', label: 'History' },
  ];

  return (
    <div className="view-navigation">
      <div className="nav-icons flex gap-2 justify-center">
        {navItems.map((item) => (
          <div
            key={item.view}
            // Use the 'active' class defined in globals.css
            className={`nav-icon flex flex-col items-center py-2 px-3 rounded-lg cursor-pointer transition-all duration-200 text-gray-500 border border-gray-200 bg-white hover:bg-blue-50 hover:text-blue-600 hover:border-blue-500 min-w-[70px] ${
              activeView === item.view ? 'active' : ''
            }`}
            onClick={() => onSwitchView(item.view)}
            data-view={item.view}
          >
            <i className={`${item.icon} text-sm mb-1`}></i>
            <span className="text-xs whitespace-nowrap">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------
// --- Main Views (Center Column) ---
// ----------------------------------------------------------------------

interface ViewProps {
  selectedStream: Stream;
  selectedVersion: string;
}

const HomeView: React.FC = () => {
    // We use PRD's data as a sample for the "Stream Health" chart
    const prdHealth = homeData.streamHealthStatus.PRD;

    return (
        <div id="home-view" className="view-content active-view">
            <h2 className="text-2xl font-bold mb-4 text-gray-800 sticky top-0 bg-white py-3 z-10 border-b border-gray-200 -mt-6 -mx-6 px-6 shadow-sm">
                Project Dashboard Overview
            </h2>
            <div className="home-grid grid grid-cols-2 gap-3">
                {/* Builds per Stream */}
                <div className="home-chart-card bg-white p-3 rounded-lg shadow-sm border border-gray-200 min-h-[140px] flex flex-col">
                    <h3 className="mb-2 text-xs text-gray-800 font-semibold pb-1 border-b border-gray-200 flex-shrink-0 uppercase tracking-wide">Builds per Stream</h3>
                    <ChartPlaceholder id="builds-chart" name="Builds" />
                    <div className="flex justify-center gap-3 mt-2 pt-2 border-t border-gray-100">
                        <div className="flex items-center gap-1"><div className="w-3 h-2 bg-blue-500 rounded-sm"></div><span className="text-[9px] text-gray-600">Build Count</span></div>
                    </div>
                </div>

                {/* Stream Health Status (using PRD as example) */}
                <div className="home-chart-card bg-white p-3 rounded-lg shadow-sm border border-gray-200 min-h-[140px] flex flex-col">
                    <h3 className="mb-2 text-xs text-gray-800 font-semibold pb-1 border-b border-gray-200 flex-shrink-0 uppercase tracking-wide">Stream Health (Example: PRD)</h3>
                    <ChartPlaceholder id="cumulative-flow-chart" name="Cumulative Flow" healthData={prdHealth} />
                    <div className="flex justify-center gap-2 mt-2 pt-2 border-t border-gray-100">
                        <div className="flex items-center gap-1"><div className="w-2 h-2 bg-yellow-500 rounded-sm"></div><span className="text-[8px] text-gray-600">To Do</span></div>
                        <div className="flex items-center gap-1"><div className="w-2 h-2 bg-blue-500 rounded-sm"></div><span className="text-[8px] text-gray-600">In Progress</span></div>
                        <div className="flex items-center gap-1"><div className="w-2 h-2 bg-green-500 rounded-sm"></div><span className="text-[8px] text-gray-600">Done</span></div>
                    </div>
                </div>
                
                {/* Delivery Status */}
                <div className="home-chart-card bg-white p-3 rounded-lg shadow-sm border border-gray-200 min-h-[140px] flex flex-col">
                    <h3 className="mb-2 text-xs text-gray-800 font-semibold pb-1 border-b border-gray-200 flex-shrink-0 uppercase tracking-wide">Delivery Status</h3>
                    <ChartPlaceholder id="delivery-gauge" name="Delivery Gauge" />
                    <div className="flex justify-center gap-2 mt-2 pt-2 border-t border-gray-100">
                        <div className="flex items-center gap-1"><div className="w-2 h-2 bg-green-500 rounded-sm"></div><span className="text-[8px] text-gray-600">On Time</span></div>
                        <div className="flex items-center gap-1"><div className="w-2 h-2 bg-red-500 rounded-sm"></div><span className="text-[8px] text-gray-600">Delayed</span></div>
                    </div>
                </div>

                {/* Blockers Summary */}
                <div className="home-chart-card bg-white p-3 rounded-lg shadow-sm border border-gray-200 min-h-[140px] flex flex-col">
                    <h3 className="mb-2 text-xs text-gray-800 font-semibold pb-1 border-b border-gray-200 flex-shrink-0 uppercase tracking-wide">Active Blockers</h3>
                    <ChartPlaceholder id="blockers-chart" name="Blockers Bar" />
                    <div className="flex justify-center gap-3 mt-2 pt-2 border-t border-gray-100">
                        <div className="flex items-center gap-1"><div className="w-3 h-2 bg-red-500 rounded-sm"></div><span className="text-[9px] text-gray-600">Active Blockers</span></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const KanbanView: React.FC<ViewProps> = ({ selectedVersion }) => {
  const renderContent = () => {
    if (!selectedVersion) {
      return (
        <tr>
          <td colSpan={4} className="p-8 text-center text-gray-500">
            <div className="flex flex-col items-center justify-center">
              <i className="fas fa-arrow-up text-2xl text-blue-400 mb-3"></i>
              <p className="text-md font-medium mb-2">Select a Build Version</p>
              <p className="text-sm">Please select a **Build Version** from the left panel to view the Kanban board.</p>
            </div>
          </td>
        </tr>
      );
    }
    
    // Placeholder for actual Kanban/Issue data rendering
    return (
      <tr>
        <td colSpan={4} className="p-8 text-center text-gray-500">
          <div className="flex flex-col items-center justify-center">
            <i className="fas fa-columns text-4xl text-blue-600 mb-4"></i>
            <p className="text-lg font-medium mb-2">Kanban Data for: **{selectedVersion}**</p>
            <p className="text-sm">Implement logic to fetch and display Kanban tasks here.</p>
          </div>
        </td>
      </tr>
    );
  };

  const renderIssueContent = () => {
    if (!selectedVersion) {
      return <tr><td colSpan={5} className="text-center p-8 text-gray-500">Select a Build Version to view project issues</td></tr>;
    }
    
    // Placeholder for actual Issue data rendering
    return <tr><td colSpan={5} className="text-center p-8 text-gray-500">Project issues table data for **{selectedVersion}** goes here.</td></tr>;
  };


  return (
    <div id="kanban-view" className="view-content">
      <h2 id="project-title" className="text-2xl font-bold text-gray-800 sticky top-0 bg-white py-4 z-10 border-b border-gray-200 -mt-6 -mx-6 px-6 shadow-sm">
        {selectedVersion || 'Select a Project'}
      </h2>
      <div className="kanban-header font-bold mb-4 text-xl text-blue-600 py-2 border-b-2 border-blue-600 mt-2">
        Weekly Systems Assignment KANBAN Board
      </div>
      <table className="kanban-table w-full border-collapse mt-4 text-sm">
        <thead>
          <tr>
            <th className="p-3 text-left border border-gray-200 bg-gray-50 font-semibold text-gray-500 text-xs">Team</th>
            <th className="p-3 text-left border border-gray-200 bg-yellow-100 font-semibold text-yellow-800 text-xs">To Do</th>
            <th className="p-3 text-left border border-gray-200 bg-blue-100 font-semibold text-blue-800 text-xs">In Progress</th>
            <th className="p-3 text-left border border-gray-200 bg-green-100 font-semibold text-green-800 text-xs">Done</th>
          </tr>
        </thead>
        <tbody>{renderContent()}</tbody>
      </table>
      
      <h3 className="mt-8 text-xl font-semibold">Project Issues</h3>
      <table className="issues-table mt-4 w-full border-collapse">
        <thead>
          <tr>
            <th className="p-3 text-left border-b border-gray-200 font-semibold text-gray-500 text-sm bg-gray-50">Department</th>
            <th className="p-3 text-left border-b border-gray-200 font-semibold text-gray-500 text-sm bg-gray-50">Blockers</th>
            <th className="p-3 text-left border-b border-gray-200 font-semibold text-gray-500 text-sm bg-gray-50">Risks</th>
            <th className="p-3 text-left border-b border-gray-200 font-semibold text-gray-500 text-sm bg-gray-50">Mitigation</th>
            <th className="p-3 text-left border-b border-gray-200 font-semibold text-gray-500 text-sm bg-gray-50">Help Needed</th>
          </tr>
        </thead>
        <tbody>{renderIssueContent()}</tbody>
      </table>
    </div>
  );
};

const ScrumView: React.FC<ViewProps> = ({ selectedVersion }) => {
    // Placeholder data based on original HTML values
    const data = selectedVersion ? {
        version: selectedVersion,
        dates: "01/09/2025 - 15/09/2025",
        sprint: "Sprint 47",
        status: "In Progress",
        progress: "60%",
        daysRemaining: "5",
        todo: "12",
        inprogress: "25",
        done: "38",
        blockers: "4",
        behind: "2",
        resolvedBlockers: "1",
        todoInprogress: "7",
        inprogressDone: "5",
        slippageRate: "8%",
    } : null;

  if (!selectedVersion || !data) {
    return (
        <div id="scrum-view" className="view-content">
            <h2 className="text-2xl font-bold text-gray-800 sticky top-0 bg-white py-4 z-10 border-b border-gray-200 -mt-6 -mx-6 px-6 shadow-sm">
                Select a Project
            </h2>
             <div className="text-center p-20 text-gray-500">
                <i className="fas fa-chart-line text-4xl text-purple-500 mb-4"></i>
                <p className="text-lg font-medium mb-2">No Project Selected</p>
                <p className="text-sm">Please select a Stream and Build Version to view the Scrum Report.</p>
            </div>
        </div>
    );
  }

  const SnapshotItem: React.FC<{ label: string; value: string; id: string }> = ({ label, value, id }) => (
    <div className="snapshot-item p-3 bg-gray-50 rounded-md text-center border border-gray-200 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="snapshot-label text-xs text-gray-500 mb-2 font-medium">{label}</div>
      <div className="snapshot-value text-lg font-bold" id={id}>{value}</div>
    </div>
  );

  const StatusItem: React.FC<{ label: string; value: string; id: string; color: string }> = ({ label, value, id, color }) => (
    // Note: Tailwind uses JIT compilation, so colors like bg-red-500 must be fully written out in the template/CSS for dynamic use
    <div className="status-item p-3 bg-white rounded-md text-center border border-gray-200 relative shadow-sm">
      <div className={`absolute top-0 left-0 right-0 h-1 bg-${color}-500`}></div>
      <div className="status-label text-xs text-gray-500 mb-2 font-medium uppercase mt-2">{label}</div>
      <div className={`status-value text-xl font-bold text-${color}-600`} id={id}>{value}</div>
    </div>
  );

  return (
    <div id="scrum-view" className="view-content">
      <h2 id="scrum-project-title" className="text-2xl font-bold text-gray-800 sticky top-0 bg-white py-4 z-10 border-b border-gray-200 -mt-6 -mx-6 px-6 shadow-sm">
        {data.version}
      </h2>
      
      <div className="scrum-project-info mt-2 flex gap-6 mb-6 p-4 rounded-lg text-white shadow-md bg-gradient-to-r from-purple-500 to-indigo-600 text-sm">
        <div className="info-item flex flex-col flex-1">
          <label className="text-xs text-purple-200 mb-1 uppercase tracking-wider">Version:</label>
          <span id="scrum-version" className="font-semibold text-base">{data.version}</span>
        </div>
        <div className="info-item flex flex-col flex-1">
          <label className="text-xs text-purple-200 mb-1 uppercase tracking-wider">Dates:</label>
          <span id="scrum-dates" className="font-semibold text-base">{data.dates}</span>
        </div>
        <div className="info-item flex flex-col flex-1">
          <label className="text-xs text-purple-200 mb-1 uppercase tracking-wider">Sprint:</label>
          <span id="scrum-sprint" className="font-semibold text-base">{data.sprint}</span>
        </div>
      </div>
      
      {/* Sprint Snapshot */}
      <div className="sprint-snapshot mb-6 p-4 bg-white rounded-lg shadow-sm border-l-4 border-purple-500">
        <h3 className="mb-4 text-gray-700 text-lg font-semibold flex items-center gap-2">📊 Sprint Snapshot</h3>
        <div className="snapshot-grid grid grid-cols-3 gap-4">
            <SnapshotItem label="Status" value={data.status} id="sprint-status" />
            <SnapshotItem label="Progress" value={data.progress} id="sprint-progress" />
            <SnapshotItem label="Days Remaining" value={data.daysRemaining} id="days-remaining" />
        </div>
      </div>
      
      {/* Task Status */}
      <div className="task-status mb-6 p-4 bg-white rounded-lg shadow-sm border-l-4 border-green-500">
        <h3 className="mb-4 text-gray-700 text-lg font-semibold flex items-center gap-2">✅ Task Status</h3>
        <div className="status-grid grid grid-cols-5 gap-2">
            <StatusItem label="To Do" value={data.todo} id="todo-count" color="gray" />
            <StatusItem label="In Progress" value={data.inprogress} id="inprogress-count" color="blue" />
            <StatusItem label="Done" value={data.done} id="done-count" color="green" />
            <StatusItem label="Blockers" value={data.blockers} id="blockers-count" color="red" />
            <StatusItem label="Behind Schedule" value={data.behind} id="behind-count" color="yellow" />
        </div>
      </div>
      
      {/* Weekly Changes */}
      <div className="weekly-changes mb-4 p-4 bg-white rounded-lg shadow-sm border-l-4 border-yellow-500">
        <h3 className="mb-4 text-gray-700 text-lg font-semibold flex items-center gap-2">📈 Changes in the Last Week</h3>
        <div className="changes-grid grid grid-cols-4 gap-2">
            <StatusItem label="Resolved Blockers" value={data.resolvedBlockers} id="resolved-blockers" color="green" />
            <StatusItem label="To Do → In Progress" value={data.todoInprogress} id="todo-inprogress" color="blue" />
            <StatusItem label="In Progress → Done" value={data.inprogressDone} id="inprogress-done" color="green" />
            <StatusItem label="Slippage Rate" value={data.slippageRate} id="slippage-rate" color="red" />
        </div>
      </div>
    </div>
  );
};


const HistoryView: React.FC = () => {
    // Helper component for timeline items
    const TimelineItem: React.FC<MilestoneItem & { index: number }> = ({ date, title, desc, index }) => (
        <div className="timeline-item relative mb-6">
            {/* Dynamic color for the dot */}
            <div className="absolute -left-[9px] top-1 h-4 w-4 bg-blue-600 rounded-full border-2 border-white shadow"></div>
            <div className="timeline-content pl-4">
                <div className="timeline-date text-xs text-gray-500 mb-1">{date}</div>
                <div className="p-3 bg-gray-50 rounded-md border-l-2 border-blue-500 shadow-sm">
                    <div className="milestone-title font-semibold text-gray-800">{title}</div>
                    <div className="milestone-desc text-sm text-gray-600">{desc}</div>
                </div>
            </div>
        </div>
    );
    
    // Helper component for metrics
    const MetricItemComponent: React.FC<MetricItem> = ({ label, value }) => (
        <div className="metric-item p-4 bg-white rounded-lg shadow-sm text-center border-t-4 border-blue-400">
            <div className="metric-label text-sm text-gray-500 mb-2">{label}</div>
            <div className="metric-value text-2xl font-bold text-gray-800">{value}</div>
        </div>
    );

    return (
        <div id="history-view" className="view-content">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 sticky top-0 bg-white py-4 z-10 border-b border-gray-200 -mt-6 -mx-6 px-6 shadow-sm">Project History & Milestones</h2>
            
            <div className="milestones-timeline mb-8">
                <h3 className="text-xl font-semibold mb-4 text-gray-700">Key Milestones</h3>
                <div className="timeline relative pl-6">
                    <div className="absolute left-2 top-0 h-full w-0.5 bg-gray-200"></div>
                    {projectMilestones.map((milestone, index) => (
                        <TimelineItem key={index} {...milestone} index={index} />
                    ))}
                </div>
            </div>
            
            <div className="historical-data mb-6">
                <h3 className="text-xl font-semibold mb-4 text-gray-700">Project Metrics Over Time</h3>
                <div className="metrics-grid grid grid-cols-4 gap-4">
                    {projectMetrics.map((metric, index) => (
                        <MetricItemComponent key={index} {...metric} />
                    ))}
                </div>
            </div>
        </div>
    );
};


// ----------------------------------------------------------------------
// --- Right Sidebar Component ---
// ----------------------------------------------------------------------

const RightSidebar: React.FC = () => {
  // Helper component for compact timeline items
  const CompactTimelineItem: React.FC<DeploymentItem> = ({ date, title, status, planned }) => (
    <div className="timeline-item relative mb-2">
      {/* Dynamic color for the dot, using a ternary to ensure tailwind classes are fully written out */}
      <div className={`absolute -left-[7px] top-1 h-2.5 w-2.5 
            ${status === 'green' ? 'bg-green-500' : status === 'orange' ? 'bg-orange-500' : 'bg-red-500'} 
            rounded-full border-2 border-white shadow-sm`}>
      </div>
      <div className="timeline-content pl-3">
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-0.5">
          <span>{date}</span>
        </div>
        {/* Dynamic color for the border and background */}
        <div className={`p-1.5 
            ${status === 'green' ? 'bg-green-50 border-l-2 border-green-500' : status === 'orange' ? 'bg-orange-50 border-l-2 border-orange-500' : 'bg-red-50 border-l-2 border-red-500'} 
            rounded shadow-xs`}>
          <div className="deployment-title font-medium text-gray-800 text-sm">{title}</div>
          {planned && <div className="deployment-status text-xs text-red-600 mt-0.5">Planned GO-LIVE: {planned}</div>}
        </div>
      </div>
    </div>
  );

  return (
    <div className="card card-scrollable bg-white rounded-xl shadow-md p-6 transition-transform duration-300 hover:-translate-y-1">
      
      {/* Upcoming Deployments */}
      <h3 className="text-lg font-semibold mb-3">Upcoming Deployments</h3>
      <div className="deployment-list compact-timeline">
        <div className="timeline relative pl-4">
          <div className="absolute left-2 top-0 h-full w-0.5 bg-gray-200"></div>
          {deploymentData.map((item, index) => (
            <CompactTimelineItem key={index} {...item} />
          ))}
        </div>
      </div>

      {/* Deployed Projects */}
      <h3 className="text-lg font-semibold my-3">Deployed Projects</h3>
      <div className="deployment-list compact-timeline">
        <div className="timeline relative pl-4">
          <div className="absolute left-2 top-0 h-full w-0.5 bg-gray-200"></div>
          {deployedData.map((item, index) => (
            <CompactTimelineItem key={index} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
};


// ----------------------------------------------------------------------
// --- Main Dashboard Component ---
// ----------------------------------------------------------------------

const Dashboard: React.FC = () => {
  // State management to replace vanilla JS DOM manipulation and global variables
  const [activeView, setActiveView] = useState<View>('home');
  const [selectedStream, setSelectedStream] = useState<Stream>('');
  const [selectedVersion, setSelectedVersion] = useState<string>('');

  const renderActiveView = useCallback(() => {
    const props = { selectedStream, selectedVersion };
    switch (activeView) {
      case 'home':
        return <HomeView />;
      case 'kanban':
        return <KanbanView {...props} />;
      case 'scrum':
        return <ScrumView {...props} />;
      case 'history':
        return <HistoryView />;
      default:
        return <HomeView />;
    }
  }, [activeView, selectedStream, selectedVersion]);

  return (
    <div id="main-dashboard" className="page active-page">
      <div className="container mx-auto p-5 max-w-screen-2xl">
        
        {/* Dashboard Header */}
        <div className="dashboard-header flex justify-between items-center mb-6 pb-4 border-b border-gray-200 gap-4 flex-nowrap">
          <div className="header-left flex-shrink-0">
            <h1 className="text-3xl font-bold text-blue-600">
              Project Management Dashboard
            </h1>
          </div>

          <div className="header-center flex-grow flex justify-center">
            {/* View Navigation handles view switching via state hook */}
            <ViewNavigation activeView={activeView} onSwitchView={setActiveView} />
          </div>

          {/* Search Container */}
          <div className="search-container flex-grow flex justify-end max-w-md">
            <div className="search-wrapper relative w-full max-w-sm">
              <input
                type="text"
                className="search-bar w-full h-10 py-2 pr-4 pl-10 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                placeholder="Search projects..."
              />
              <i className="fas fa-search search-icon absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
              <div id="search-results" className="search-results absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg max-h-52 overflow-y-auto z-10" style={{ display: 'none' }}></div>
            </div>
          </div>
        </div>

        {/* Dashboard Grid - Uses the custom grid-cols-dashboard from tailwind.config.ts */}
        <div id="dashboard-grid" className="dashboard-grid grid grid-cols-dashboard gap-6">
          
          {/* Left Column (Sidebar) */}
          <LeftSidebar
            selectedStream={selectedStream}
            setSelectedStream={setSelectedStream}
            selectedVersion={selectedVersion}
            setSelectedVersion={setSelectedVersion}
            activeView={activeView}
          />

          {/* Center Column (Active View) - Renders the appropriate component based on state */}
          <div className="card card-scrollable bg-white rounded-xl shadow-md p-6 transition-transform duration-300 hover:-translate-y-1">
            {renderActiveView()}
          </div>

          {/* Right Column (Deployments) */}
          <RightSidebar />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;