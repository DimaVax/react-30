import TaskItem from "../TaskItem/TaskItem";
import {useSelector, useDispatch} from "react-redux";
import {filterTasks} from "../../redux/filter/action";
import styles from './TaskList.module.scss'

const TaskList = () => {
  const dispatch = useDispatch();

  const tasks = useSelector((state) => state.tasks);
  const filter = useSelector(state => state.filter);

  const onInput = (e) => {
    const keyword = e.currentTarget.value;
    dispatch(filterTasks(keyword));
  }

  return (
      <div className={styles.taskList}>
        <input  type="text" placeholder="Enter a keyword" onInput={onInput}/>

        <ul>
          {tasks.map((t) => {
            if (t.text.includes(filter)) {
              return <TaskItem key={t.id} task={t}/>;
            }

            return null;
          })}
        </ul>
      </div>
  );
};

export default TaskList;
