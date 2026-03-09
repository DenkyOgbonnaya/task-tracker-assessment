import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { FilterType } from "../../types/task";

import { useTheme } from "@/src/hooks/useTheme";
import { createStyles } from "./styles";
interface FilterTabsProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

const FILTERS: FilterType[] = ["All", "Active", "Completed"];

export const FilterTabs: React.FC<FilterTabsProps> = ({
  currentFilter,
  onFilterChange,
}) => {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  return (
    <View style={styles.container}>
      {FILTERS.map((filter) => {
        const isActive = currentFilter === filter;
        return (
          <TouchableOpacity
            key={filter}
            style={[styles.tab, isActive ? styles.activeTab : null]}
            onPress={() => onFilterChange(filter)}
            activeOpacity={0.8}
          >
            <Text
              style={[styles.tabText, isActive ? styles.activeTabText : null]}
            >
              {filter}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};
