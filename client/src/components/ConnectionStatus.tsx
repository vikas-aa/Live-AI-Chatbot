import React from 'react';
import classNames from 'classnames';

interface ConnectionStatusProps {
    isConnected: boolean;
}

export const ConnectionStatus: React.FC<ConnectionStatusProps> = ({ isConnected }) => {
    return (
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/50 dark:bg-zinc-900/50 border border-orange-200 dark:border-orange-800/30 backdrop-blur-sm shadow-sm">
            <div
                className={classNames(
                    "w-2 h-2 rounded-full transition-colors duration-300",
                    isConnected ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" : "bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.5)]"
                )}
            />
            <span className={classNames("text-xs font-medium", isConnected ? "text-emerald-700 dark:text-emerald-400" : "text-orange-700 dark:text-orange-400")}>
                {isConnected ? "Connected" : "Disconnected"}
            </span>
        </div>
    );
};
